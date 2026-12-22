<<<<<<< HEAD
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
=======
# Rindy Rithysak · IT Support

A React portfolio built with Vite.

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys
`dist/` to GitHub Pages whenever changes are pushed to `main`.

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. The expected site URL is
https://rindyrithysak.github.io/portfolio/.
>>>>>>> 40154b14f150bd5e3977f20278f1de8db9cf2cac
