# Roadmap

## Shared maintenance

- [ ] Update application and development dependencies, refresh the lockfile, and resolve peer-dependency or build issues.

## Rebrand and project foundation

- [ ] Rebrand Sakai as a Web Art Work template while retaining required upstream attribution and trademark notices.
- [ ] Update `LICENSE`, `README.md`, package metadata, repository URLs, issue links, and author/maintainer details.
- [ ] Add or update `NOTICE.md` to document upstream attribution, license obligations, and the project's independent status.
- [ ] Audit public assets, titles, favicons, social metadata, documentation, and deployment configuration for legacy branding.
- [ ] Document installation, local development, build, deployment, and template-license usage so the template can be used correctly.
- [ ] Review every retained upstream reference manually; preserve historical and legal references rather than blindly replacing them.

## ngx-prime migration

- [ ] Replace upstream PrimeNG and PrimeUIX dependencies with the published `ngx-prime` and required `@wawjs/css-prime-*` packages.
- [ ] Update all imports, theme configuration, and showcase examples to the ngx-prime package names and APIs.
- [ ] Build and test the application against ngx-prime.

## Angular migrations

- [ ] Run Angular v20 migration.
- [ ] Review and manually fix every generated code migration change.
- [ ] Run Angular v21 migration.
- [ ] Review and manually fix every generated code migration change.
- [ ] Run Angular v22 migration.
- [ ] Review and manually fix every generated code migration change.
- [ ] Run a production build and tests after each migration step.

## GitHub Pages deployment

- [ ] Replace the existing Versal deployment with GitHub Pages.
- [ ] Add a GitHub Actions workflow that builds and deploys the static application to Pages.
- [ ] Use the repository-name domain as the GitHub Pages custom domain in `CNAME`.
- [ ] Verify SPA route fallback and the deployed custom domain.
