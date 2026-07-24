# storefront-e2e-bdd

Cypress + Cucumber BDD suite for an e-commerce storefront, run against the
public [Magento demo store](https://magento.softwaretestingboard.com).

This is a clean rebuild of the structure and approach I first built in 2022,
automating a price aggregator's web platform. The approach:

- **Domain-first organization.** Features are grouped by page domain
  (`homepage/`, `plp/`, `pdp/`, `search/`, `seo/`), with step definitions
  mirroring the same domains — not grouped by test type. When a page changes,
  everything about it is in one place.
- **Small features, one concern each.** A feature file covers one component
  or behaviour (sorting, breadcrumbs, empty states), not a page-sized dump.
- **SEO is a test domain, not an afterthought.** robots.txt, titles, and
  heading structure are asserted like any functional flow — on an
  organic-traffic business these ARE the product.
- **Plain-language scenarios.** Gherkin that a PM could read, with the
  CSS-selector noise pushed down into page objects.

## What 2026-me changed from the 2022 original

- Mobile coverage is a `@mobile` tag + viewport switch, not a parallel copy
  of every spec (halves the maintenance surface)
- Modern preprocessor stack (`@badeball/cypress-cucumber-preprocessor` +
  esbuild) instead of the deprecated one
- Tag-filtered runs (`@smoke` on every push, full `@regression` weekly) via
  GitHub Actions instead of manual pre-release runs

## Structure

```
cypress/
├── e2e/
│   ├── features/           # Gherkin, one folder per page domain
│   │   ├── homepage/
│   │   ├── plp/            # product listing: sorting, breadcrumbs
│   │   ├── pdp/            # product detail
│   │   ├── search/         # results, empty state, mobile
│   │   └── seo/            # robots, titles, heading structure
│   └── step_definitions/   # steps, mirroring the feature domains
└── support/
    └── pages/              # page objects: selectors + actions only
```

## Run it

```bash
npm install
npm test                # everything
npm run test:smoke      # @smoke only
npm run test:regression # @regression only
npm run test:mobile     # @mobile only
npm run cy:open         # interactive
```
