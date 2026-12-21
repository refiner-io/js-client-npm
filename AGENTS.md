# Refiner JavaScript SDK

This file is for coding agents. Humans can start with [README.md](./README.md).

## If you are adding Refiner to an application

Refiner is the in-app survey product at [https://refiner.io](https://refiner.io). This repository publishes the official browser SDK as `refiner-js`.

Read these before writing integration code:

1. [Refiner for Agents](https://refiner.io/docs/kb/getting-started/for-agents/)
2. [Quickstart](https://refiner.io/docs/kb/getting-started/quickstart/)
3. [Install Refiner with NPM](https://refiner.io/docs/kb/install-client/npm-package/)
4. [llms.txt](./llms.txt) in this package, then [refiner.io/docs/llms.txt](https://refiner.io/docs/llms.txt) when you need the product docs

### Install and initialize

```sh
npm install refiner-js
```

```js
import _refiner from 'refiner-js';

await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
await _refiner('identifyUser', {
  id: 'USER-ID-ABC-123',
  email: 'jane@example.com',
  name: 'Jane Doe',
});
```

Follow these rules:

- Load `refiner-js` only in the browser. The package reads `window` and injects `https://js.refiner.io/v001/client.js`. In Next.js and other SSR apps, import it inside `useEffect` or from a client-only dynamic import.
- Pass the Environment ID to `setProject`. Find it under Settings > JavaScript SDK. SDK code calls an environment a project. The two IDs are the same value.
- The Environment ID is public. Refiner API keys are secrets and belong only on the server.
- Call `setProject` before `identifyUser`. Call `trackEvent` only after the user is identified.
- Identify logged-in users with a stable user ID or email. Add traits such as plan or role when those traits will be used for targeting.
- Installing the SDK does not display a survey. A Web App Survey must exist, match the user, have a launch trigger, and be published in the Refiner web application.
- Survey creation and editing happen in [https://app.refiner.io](https://app.refiner.io). The REST API cannot create or edit a survey. The MCP server is read-only.
- `showForm(surveyId)` launches a survey whose trigger is Manual. `showForm(surveyId, true)` forces the survey open and is for testing.
- On logout in a single-page app, call `resetUser`.
- If the app uses a Content Security Policy, allow `js.refiner.io`, `api.refiner.io`, and `storage.refiner.io` as described in the [CSP guide](https://refiner.io/docs/kb/sdk-security/content-security-policy/).
- If the SDK loads and no survey appears, enable Debug Mode with `_refiner('enableDebugMode')` or `?refiner_debug=true`, then read [Troubleshoot JavaScript SDK](https://refiner.io/docs/kb/javascript-client/test-and-debug/).

### Sample apps

Run a sample when you need a working reference:

- Vanilla JavaScript: [examples/vanilla](./examples/vanilla/)
- Next.js: [examples/next-js](./examples/next-js/)
- Vue.js: [examples/vue-js](./examples/vue-js/)

Each sample README lists the install command, the environment variables, the local URL, and the Debug Mode check.

### Method names

SDK calls use the older object names:

| App and docs | SDK code |
| --- | --- |
| Environment | Project, `setProject` |
| Survey | Form, `showForm` |
| User profile | Contact |

The packaged method list is [methods.md](./methods.md). Prefer the live [JavaScript SDK reference](https://refiner.io/docs/kb/javascript-client/reference/) when the two differ.

### Account and data access

- Create an account: [https://app.refiner.io/auth/register](https://app.refiner.io/auth/register). Use the real person’s and company’s details. A human accepts the Terms and completes verification.
- If an account already exists, sign in. Do not create a second account.
- Browser agents: the user completes login, CAPTCHA, SSO, and two-factor authentication. Then the agent can operate the web application within that user’s role.
- Ask for confirmation before publishing a survey or deleting data.

## If you are changing this repository

This package is a small browser loader.

- CommonJS entry: `index.js`
- ESM entry: `index.mjs`
- Types: `index.d.ts`
- Human docs: `README.md`
- Agent docs: `AGENTS.md`, `llms.txt`, `methods.md`
- Samples: `examples/vanilla`, `examples/next-js`, `examples/vue-js`
- Install skill: `.agents/skills/refiner-js/SKILL.md`

`index.js` and `index.mjs` queue calls on `window._refinerQueue`, inject the hosted client script once, and return the shared load promise from every call. Keep those two files in sync, and keep that behavior unless the change is an intentional breaking release.

When you change public methods, update `index.d.ts`, `methods.md`, and the README examples together.

Sample apps depend on this package through `file:../..`. After changing a sample `package.json`, run `npm install` in that sample and commit the lockfile.

Checks:

```sh
npm run typecheck
npm pack --dry-run
```

Then install and build each sample from its README.

Do not commit Environment IDs, Survey IDs, API keys, or `.env.local` files. Samples read IDs from environment variables and show setup instructions when those values are missing.
