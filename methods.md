# Refiner JavaScript SDK methods

This file lists the browser SDK methods used with `refiner-js`. The canonical reference is the [JavaScript SDK reference](https://refiner.io/docs/kb/javascript-client/reference/).

Every call returns a `Promise<void>` that settles when the hosted client script has loaded. The wrapper queues the call and the Refiner client runs it after load.

```js
import _refiner from 'refiner-js';
```

In SDK code, an environment is a project and a survey is a form.

## Setup

| Call | Purpose |
| --- | --- |
| `_refiner('setProject', environmentId)` | Set the Environment ID and start the client. Call this first. |
| `_refiner('enableDebugMode')` | Show the Debug Panel and write SDK logs to the browser console. |
| `_refiner('disableDebugMode')` | Turn Debug Mode off. |
| `_refiner('setColorScheme', 'auto' \| 'light' \| 'dark')` | Choose the survey color scheme. |
| `_refiner('disableClient')` | Stop Refiner traffic and close open surveys. |
| `_refiner('enableClient')` | Resume a client that was disabled. |

## Identify and track users

| Call | Purpose |
| --- | --- |
| `_refiner('identifyUser', traits, options?)` | Identify a user. `traits` needs `id` or `email`. Optional `options` can include `locale`, `country`, `signature`, and `write_operation`. |
| `_refiner('setUser', traits, options?)` | Store user traits locally and send them later, when a survey is shown. Mentioned by the SDK reference as an alternative to `identifyUser`. |
| `_refiner('addToUser', traits)` | Add traits. This can be used in anonymous mode. |
| `_refiner('setAnonymousId', anonymousId)` | Replace the generated anonymous ID. |
| `_refiner('setLocale', 'fr')` | Set preferred language. Call this before `identifyUser`. |
| `_refiner('setCountry', 'fr')` | Set country and skip IP lookup. Call this before `identifyUser`. |
| `_refiner('setWriteOperation', 'append' \| 'replace')` | Choose whether later identify calls append or replace traits. |
| `_refiner('trackEvent', eventName)` | Record that an identified user did something. Event tracking is available on Growth and Enterprise plans. |
| `_refiner('startSession')` | Mark the start of a new user session. |
| `_refiner('resetUser')` | Clear the identified user, for example after logout. |

`identifyUser` traits can include an `account` object with its own `id` for B2B apps. Date traits should use names that end in `_at` or `_date`.

Identity Verification signatures are computed on the server and passed as `options.signature`. Never put the API key in frontend code.

## Surveys and responses

| Call | Purpose |
| --- | --- |
| `_refiner('showForm', surveyId, force?)` | Show a survey with a Manual trigger. `force: true` is for testing. |
| `_refiner('dismissForm')` | Close the open survey and record a dismissal. |
| `_refiner('closeForm')` | Close the open survey without recording a dismissal. |
| `_refiner('addToResponse', data \| null)` | Attach hidden fields to upcoming responses, or clear them with `null`. |
| `_refiner('tagResponse', tags \| null)` | Tag upcoming responses. Up to ten tags. |

## Consent and storage

| Call | Purpose |
| --- | --- |
| `_refiner('requireUserConsent')` | Keep the SDK inactive until consent is confirmed. Call this right after `setProject`. |
| `_refiner('confirmUserConsent')` | Activate the SDK after the user consents. |
| `_refiner('revokeUserConsent')` | Return the SDK to the consent-required state. |
| `_refiner('setClientStorageMethod', method)` | `localStorageFallbackCookies`, `localStorage`, or `sessionStorage`. |

## Callbacks

| Call | When it runs |
| --- | --- |
| `_refiner('onBeforeShow', callback)` | Before a survey is shown. Call `next()` to continue, or return `false` to cancel. |
| `_refiner('onShow', callback)` | When a survey becomes visible. |
| `_refiner('onClose', callback)` | When the survey widget closes. |
| `_refiner('onComplete', callback)` | When the user submits the survey. |
| `_refiner('onDismiss', callback)` | When the user dismisses the survey. |
| `_refiner('onNavigation', callback)` | When the user moves through the survey. |
| `_refiner('onError', callback)` | When a client request to Refiner fails. |
| `_refiner('onRequestResponse', callback)` | When the client receives a backend response. |

## Context variables

These placeholders can be used in `identifyUser` and `addToResponse` values: `__COUNTRY_CODE__`, `__CURRENT_URL__`, `__IP_ADDRESS__`, `__LOCALE__`, `__WEB_BROWSER__`, `__WEB_DEVICE_OS__`, `__WEB_DEVICE_TYPE__`.
