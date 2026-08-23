# ngx-prime Sakai

Web Art Work's fork of the PrimeTek [Sakai](https://github.com/primefaces/sakai-ng)
Angular admin template, migrated from PrimeNG to
[`@wawjs/ngx-prime`](https://www.npmjs.com/package/@wawjs/ngx-prime) and running
on Angular 22.

See [NOTICE.md](NOTICE.md) for upstream attribution and [LICENSE.md](LICENSE.md)
for licensing terms.

## Requirements

- Node.js 20+ (see `engines` of the `@wawjs/css-prime-*` packages for the
  toolchain's own requirements)
- npm 10+

## Install

```bash
npm install
```

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`.
The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project for production, run:

```bash
npm run build
```

This compiles the project and stores the build artifacts in the `dist/` directory.

## Running unit tests

```bash
npm test
```

## Deployment

This repository deploys to GitHub Pages via `.github/workflows/deploy.yml` on
every push to `master` — see that workflow for the build/publish steps, and
[`public/CNAME`](public/CNAME) for the custom domain configuration.

## License

MIT, retaining the original PrimeTek copyright notice — see
[LICENSE.md](LICENSE.md) and [NOTICE.md](NOTICE.md).
