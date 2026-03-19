# oneAutomation Starter Repo

This is the starter repository that feature teams can copy into a new dedicated repo.

## Purpose

- Consume the shared `one-automation` package
- Keep application-specific locators, pages, actions, fixtures, services, and tests in the team repo
- Demonstrate the intended separation between the baseline framework and project automation

## Local usage in this workspace

This starter repo consumes the shared baseline package through npm:

```json
"one-automation": "1.0.5"
```

This repository is already structured the same way a feature-team repository would consume it.

The repo-level [`.npmrc`](c:\Projects\oneQA\oneAutomation-starter-repo.npmrc) points to the local open-source Verdaccio registry:

```ini
registry=http://127.0.0.1:4874/
always-auth=false
```

The repo inherits TypeScript defaults from the published package through:

```json
"extends": "./node_modules/one-automation/tsconfig.base.json"
```

This means teams cloning the starter repo pick up the shared TypeScript baseline directly from the installed npm package.

## Next steps

1. Run `npm install`
2. Copy `.env.example` to `.env` and set project URLs
3. Replace the sample login flow with your product-specific automation
4. Change the package name from `one-automation-starter-repo` to your team repo name

## Built-in nonfunctional checks

This starter repo now includes sample specs for:

- accessibility baseline checks
- security header and cookie baseline checks

They live under `tests/nonfunctional/` and use the shared `accessibilityAuditor` and `securityAuditor` fixtures exported by `one-automation`.

Useful commands:

```bash
npm run test:accessibility
npm run test:security
```

## Centralized developer workflow

This repo does not own its own formatting or staged-file policy.

- `npm run format` calls the central `one-automation` Prettier flow
- `npm run format:check` validates formatting with the same central config
- `npm run prepare` installs the centralized pre-commit hook

That keeps local developer enforcement in the shared package instead of spreading custom hook logic across team repositories.

## GitHub CI Setup

This repo now includes strict GitHub Actions for:

- multi-platform validation
- CodeQL
- dependency review
- optional Chromium smoke execution when `APP_BASE_URL` is configured

Before enabling CI in a real GitHub repository, configure:

- repository variable `ONE_AUTOMATION_NPM_REGISTRY`
- repository secret `ONE_AUTOMATION_NPM_TOKEN`
- optional repository variable `APP_BASE_URL` for the `e2e-smoke` job

The validation workflow fails fast if the package registry variable is missing so CI never silently relies on a local-only Verdaccio setup.

## Lint inheritance

This starter repo inherits strict lint rules from the shared baseline through [eslint.config.mjs](c:\Projects\oneQA\oneAutomation-starter-repo\eslint.config.mjs).

The repo inherits lint rules from the published package through:

```js
import baseConfig from 'one-automation/eslint';

export default [...baseConfig];
```

That central policy also enforces:

- files inside `tests/` must use `.spec.*` names
- linted source files cannot contain spaces in the file name
