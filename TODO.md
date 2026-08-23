# TODO

## NG0200 circular dependency: TableModule -> TableModule (upstream bug in @wawjs/ngx-prime@22.0.0)

**Status:** Not fixable from this repo. Needs an upstream fix/release in `@wawjs/ngx-prime`.

**Symptom:** Any page that renders a table from `@wawjs/ngx-prime/table` (e.g.
`/uikit/table`, `/pages/crud`, the dashboard "Recent Sales" widget) throws:

```
RuntimeError: NG0200: Circular dependency detected for TableModule. Path: TableModule -> TableModule.
```

**Root cause (confirmed in ngx-prime source):**

File: `ngx-prime/packages/ngx-prime/src/table/table.ts`

- Line 403 — the standalone `Table` component's own `imports` array includes
  `forwardRef(() => TableModule)`:

  ```ts
  imports: [Bind, SpinnerIcon, NgTemplateOutlet, Paginator, PrimeTemplate, NgStyle, Scroller,
    forwardRef(() => TableBody), NgClass, ArrowDownIcon, ArrowUpIcon, forwardRef(() => TableModule)]
  ```

- Lines 6810-6894 — `TableModule` (an `@NgModule`) declares `Table` in its own
  `imports`/`exports` arrays (see line 6838 `Table` in `imports`, line 6865
  `Table` in `exports`).

Because `TableModule` imports `Table`, and `Table` in turn imports
`TableModule` (via `forwardRef`), Angular's DI/module graph resolution walks
`TableModule -> Table -> TableModule -> ...` and detects the cycle, raising
NG0200. There is no legitimate reason for a standalone component to list its
own containing `NgModule` in its `imports` array — this looks like a
copy/paste leftover or accidental self-reference introduced when `Table` was
converted to a standalone component while `TableModule` was kept around as a
compatibility wrapper. The likely correct fix upstream is to simply drop
`forwardRef(() => TableModule)` from the `imports` array at table.ts:403,
since none of `Table`'s own template appears to depend on anything only
`TableModule` provides (all the pieces `TableModule` re-exports, e.g.
`SortableColumn`, `ColumnFilter`, etc., are separate directives/components
already imported individually elsewhere or not needed by `Table`'s own
template).

**Why not fixed here:** The bug lives entirely inside the published
`@wawjs/ngx-prime@22.0.0` package (`node_modules/@wawjs/ngx-prime`), not in
this app's code. This repo only imports `TableModule` from
`@wawjs/ngx-prime/table` in the standard way (see
`src/app/pages/uikit/tabledemo.ts`, `src/app/pages/crud/crud.ts`,
`src/app/pages/dashboard/components/recentsaleswidget.ts`,
`src/app/pages/uikit/treedemo.ts`, `src/app/pages/uikit/overlaydemo.ts`) —
there's no wrong import path or app-side misuse to correct. Patching the
library from inside this app repo (e.g. via a postinstall patch-package step)
was judged out of scope; the correct fix belongs in the `ngx-prime` monorepo
and a new `@wawjs/ngx-prime` release.

**Next steps:** File/track this against the `ngx-prime` repo
(`packages/ngx-prime/src/table/table.ts:403`), remove the stray
`forwardRef(() => TableModule)` entry, release a patched `@wawjs/ngx-prime`,
then bump the dependency here and remove this TODO entry.

**The identical bug also exists for `TreeTable`/`TreeTableModule`:**
`packages/ngx-prime/src/treetable/treetable.ts:320` has the exact same
self-referencing pattern:

```ts
imports: [Bind, SpinnerIcon, NgTemplateOutlet, Paginator, PrimeTemplate, NgClass,
  NgStyle, forwardRef(() => TTBody), forwardRef(() => TTScrollableView),
  ArrowDownIcon, ArrowUpIcon, forwardRef(() => TreeTableModule)]
```

`TreeTableModule` likewise imports/declares `TreeTable` directly, producing
the same `TreeTableModule -> TreeTableModule` cycle. A repo-wide search
(`grep -rln "forwardRef(() => .*Module)" packages/ngx-prime/src`) found only
these two occurrences, so the mistake is isolated to `Table` and `TreeTable`
and not spread across the rest of `ngx-prime`. Same fix applies: drop the
`forwardRef(() => TreeTableModule)` entry from `treetable.ts:320`.

**Important side effect discovered while investigating the sidebar bug
(below):** this NG0200 error is thrown during Angular's change-detection
pass for *any* view that renders a `Table`, including the dashboard's
"Recent Sales" widget on the app's default `/` route. Because the error is
uncaught, it aborts change detection for the whole application shell mid
render, which is why the sidebar menu appeared empty on first load (see the
"Sidebar/menu" section below) — that was a symptom of this bug, not a
separate CSS/layout issue.

## Sidebar/menu not rendering — same root cause as the NG0200 bug above, not a CSS/layout issue

**Status:** No app-side fix needed/applied. Verified against real Chrome via
Playwright.

Investigated `app.layout.ts`, `app.sidebar.ts`, `app.menu.ts`, and the
layout SCSS in the `src/assets` submodule (`_menu.scss`, `layout.scss`,
`_responsive.scss`, `variables/_common.scss`, `variables/_light.scss`).
None of it turned out to be the problem:

- `.layout-sidebar`'s CSS (position/width/z-index/background) compiles and
  applies correctly — confirmed via computed styles in a real browser
  (`display: block`, `visibility: visible`, correct `280px` width positioned
  at the expected offset, `background-color: rgb(255, 255, 255)`).
- The legacy unprefixed custom properties the SCSS uses (`--text-color`,
  `--surface-ground`, `--surface-overlay`, etc.) are intentionally bridged in
  `variables/_common.scss` / `variables/_light.scss` to the new `--p-*`
  variables that `@wawjs/css-prime-themes`' Aura preset emits, and those
  resolve correctly at runtime (verified `--p-primary-color` computed to
  `#10b981` etc.).

The actual symptom: on the dashboard route (`/`), `app-menu`'s `<ul
class="layout-menu">` renders with zero `<li>` children — confirmed via
`document.querySelector('.layout-menu').outerHTML` in a real browser. On any
route that does **not** mount a `Table` (e.g. `/uikit/button`), the exact
same sidebar renders all 30 menu `<li>` items correctly with no console
errors. The only difference between the two routes is whether a `Table`
component is present, and the dashboard page throws the NG0200 error
documented above during its render pass. That uncaught `RuntimeError`
during Angular's change-detection traversal aborts the rest of that CD pass
application-wide, leaving `AppMenu`'s `@for` block created (the `<!--
container -->` comment is present) but never populated with `<li>` views.

**Conclusion:** this is not a separate bug. Once the upstream `ngx-prime`
NG0200 issue is fixed (see above), the sidebar will render normally on
every route, including the dashboard. No changes were made to
`app.layout.ts`, `app.sidebar.ts`, `app.menu.ts`, or the `src/assets`
submodule's SCSS, since none of it is actually broken.

## Theme/surface-color switcher — already working correctly, no fix needed

**Status:** Verified working via Playwright against real Chrome.

`app.configurator.ts` already imports `$t`, `updatePreset`, and
`updateSurfacePalette` from `@wawjs/css-prime-styled` (not the old
`@primeuix/themes`), and imports the Aura/Lara/Nora presets from
`@wawjs/css-prime-themes`. A repo-wide grep found no remaining
`@primeuix/*` imports anywhere under `src/app`.

Tested directly: opened the configurator panel (palette icon in the
topbar), clicked the "blue" primary-color swatch, and confirmed
`getComputedStyle(document.documentElement).getPropertyValue('--p-primary-color')`
changed from `#10b981` (Aura default emerald) to `#3b82f6` (blue), with all
buttons on the page visibly re-coloring and no console errors. Surface
swatches and the Aura/Lara/Nora preset buttons are present and functional
too. No code changes were needed for this item.

## Dependency overlap: tailwindcss-primeui + @wawjs/css-prime-utils — both are needed, kept intentionally

**Status:** Kept both. `tailwindcss-primeui` is NOT replaced by any
`@wawjs/css-prime-*` package.

Checked the installed contents of `@wawjs/css-prime-utils`,
`@wawjs/css-prime-styled`, `@wawjs/css-prime-styles`, `@wawjs/css-prime-themes`,
and `@wawjs/css-prime-motion` (their READMEs plus each package's `dist/`
and `exports` map in `package.json`). All five are framework-neutral JS/CSS
utility and theme-token packages (deep-merge helpers, an event bus, style
utilities, theme presets, motion utilities) — none of them exports a
Tailwind plugin, and none registers Tailwind utility classes.

`src/assets/tailwind.css` (and many component templates across
`src/app`) rely on utility classes such as `surface-0`, `surface-900`,
`text-primary`, `bg-primary`, `outline-primary`, etc., which are generated
by the `tailwindcss-primeui` Tailwind v4 plugin (`@plugin
'tailwindcss-primeui';` in `tailwind.css`) from the same `--p-*` CSS custom
properties that `@wawjs/css-prime-themes` emits. Since `css-prime` is
described in its own README as "an independent MIT-licensed continuation
of the PrimeUIX 0.7.0 codebase," it is the spiritual successor of the
theme/token engine that `tailwindcss-primeui` was written against — but
`tailwindcss-primeui` itself was not forked/republished under the
`@wawjs` scope, so it's still required as-is for the Tailwind utility
classes to exist. Removing it would break the extensive `surface-*` /
`text-*`/`bg-*`-primary utility classes used throughout the demo pages and
layout. Both dependencies are kept.
