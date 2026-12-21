# Refiner JavaScript SDK (`refiner-js`)

Official NPM package for [Refiner](https://refiner.io), the in-app survey and customer feedback product for web and mobile apps.

`refiner-js` loads the Refiner JavaScript SDK in the browser and exposes every [client method](https://refiner.io/docs/kb/javascript-client/reference/). Calls are queued and run after the SDK script finishes loading.

Use it to identify users, track events, and show in-app surveys such as [NPS](https://refiner.io/solutions/nps/), [CSAT](https://refiner.io/solutions/csat/), and [CES](https://refiner.io/solutions/ces/).

If you are an AI agent, read [AGENTS.md](./AGENTS.md) and [Refiner for Agents](https://refiner.io/docs/kb/getting-started/for-agents/) before you change application code. The docs index for language models is [refiner.io/llms.txt](https://refiner.io/llms.txt) and [refiner.io/docs/llms.txt](https://refiner.io/docs/llms.txt). A short map of this repository is in [llms.txt](./llms.txt).

## How Refiner fits into an app

Installing this package is the first technical step. A survey appears only after all of the following are true:

1. The SDK is installed and `setProject` is called with the Environment ID.
2. The user is identified when the survey targets logged-in users.
3. A Web App Survey exists in the Refiner dashboard, matches the user, and has a launch trigger.
4. The survey is published.

Survey content, targeting, and publishing are managed in the [Refiner web application](https://app.refiner.io/). The SDK shows surveys. It does not create or edit them.

New accounts start with a free trial that includes sample surveys. [Create an account](https://app.refiner.io/auth/register) or [log in](https://app.refiner.io/auth/login). The [Quickstart](https://refiner.io/docs/kb/getting-started/quickstart/) walks through the first live survey.

## Installation

```sh
npm install refiner-js
```

The GitHub repository is [refiner-io/js-client-npm](https://github.com/refiner-io/js-client-npm). The package name is `refiner-js`.

This package runs in the browser. It uses `window` and loads `https://js.refiner.io/v001/client.js`. Import it only from client-side code.

## Environment ID

Copy the Environment ID from the Refiner dashboard under **Settings > JavaScript SDK**, or from **General Settings**. The SDK method is named `setProject` because SDK code still calls an environment a project. The Environment ID and the project ID are the same value.

The Environment ID is public and can live in frontend code. Refiner API keys are secrets. Keep them on the server. See [Identity Verification](https://refiner.io/docs/kb/sdk-security/identity-verification/).

## Initialize the SDK

Replace `YOUR_ENVIRONMENT_ID` with the Environment ID.

```js
import _refiner from 'refiner-js';

async function initRefiner() {
  await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
}

initRefiner();
```

The first call loads the SDK script and returns a `Promise<void>`. Later calls share that same load. If the script cannot load, the promise rejects.

```js
import _refiner from 'refiner-js';

async function initRefiner() {
  try {
    await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
  } catch (err) {
    console.error('Refiner client failed to load', err);
  }
}

initRefiner();
```

Common load failures are network errors, ad blockers, and Content Security Policy rules. If the app sets a CSP, allow the hosts listed in [Content Security Policy](https://refiner.io/docs/kb/sdk-security/content-security-policy/):

- `script-src`: `js.refiner.io`
- `connect-src`: `api.refiner.io`
- `frame-src`: `js.refiner.io`
- `img-src`, `media-src`, and `style-src`: `js.refiner.io` and `storage.refiner.io`

## Identify users

Identify logged-in users whenever possible. Send a stable user ID, an email address, or both, plus the traits you will use for targeting.

```js
await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');

await _refiner('identifyUser', {
  id: 'USER-ID-ABC-123',
  email: 'jane@example.com',
  name: 'Jane Doe',
  role: 'admin',
  subscription_plan: 'growth',
});
```

Call `setProject` before `identifyUser`. Call `trackEvent` only after the user is identified.

```js
await _refiner('trackEvent', 'OnboardingCompleted');
```

On logout in a single-page app, call `_refiner('resetUser')`.

Anonymous website visitors can use the SDK without `identifyUser`. Set the survey audience to website visitors. See [Identify & Track Users](https://refiner.io/docs/kb/data-index/anonymous-vs-identified-users-mode/).

## Show a survey from code

Most surveys use a dashboard trigger such as Immediate, Time delay, Page visit, or Tracked event. To launch a survey yourself, set its trigger to Manual and call `showForm` with the Survey ID.

```js
await _refiner('showForm', 'YOUR_SURVEY_ID');
```

Pass `true` as the second argument only while testing. That forces the survey to open and skips the usual checks.

```js
await _refiner('showForm', 'YOUR_SURVEY_ID', true);
```

## Framework notes

Sample apps in this repository:

- [Vanilla JavaScript](./examples/vanilla/)
- [Next.js](./examples/next-js/)
- [Vue.js](./examples/vue-js/)

See [examples/README.md](./examples/README.md) for install and run commands.

### Next.js

`refiner-js` must load in the browser. Import it inside `useEffect`, or from a Client Component that is itself loaded with `next/dynamic` and `ssr: false`.

```js
'use client';

import { useEffect } from 'react';

export default function RefinerBoot() {
  useEffect(() => {
    let cancelled = false;

    import('refiner-js').then(async (mod) => {
      if (cancelled) return;
      const _refiner = mod.default;
      await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
```

### Vue.js

Import the package in a component and initialize it after mount.

```js
import { onMounted } from 'vue';
import _refiner from 'refiner-js';

onMounted(async () => {
  await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
});
```

## Names used in code

The dashboard and docs use current product names. SDK code still uses the older names:

| In the app and docs | In SDK code |
| --- | --- |
| Environment | Project |
| Environment ID | Value passed to `setProject` |
| Survey | Form |
| Survey ID | Value passed to `showForm` |
| User profile | Contact |

## Debug an installation

Turn on Debug Mode to see whether the SDK loaded, whether the user is identified, and why a survey did not appear:

```js
await _refiner('enableDebugMode');
```

You can also add `?refiner_debug=true` to the page URL. Test in a fresh private window so earlier local storage does not affect the result. See [Troubleshoot JavaScript SDK](https://refiner.io/docs/kb/javascript-client/test-and-debug/).

## All client methods

The packaged method list is in [methods.md](./methods.md). The canonical reference is the [JavaScript SDK reference](https://refiner.io/docs/kb/javascript-client/reference/).

## Documentation

- [Refiner for Agents](https://refiner.io/docs/kb/getting-started/for-agents/)
- [Quickstart](https://refiner.io/docs/kb/getting-started/quickstart/)
- [Install Refiner with NPM](https://refiner.io/docs/kb/install-client/npm-package/)
- [JavaScript SDK](https://refiner.io/docs/kb/javascript-client/client-introduction/)
- [Core concepts](https://refiner.io/docs/kb/getting-started/glossary/)
- [MCP server](https://refiner.io/docs/kb/integrations/mcp-server/)
- [Contact support](https://refiner.io/docs/kb/getting-started/contact-support/)

## License

MIT. See [LICENSE](./LICENSE).
