---
name: refiner-js
description: Use when adding Refiner in-app surveys, NPS, CSAT, CES, or the refiner-js JavaScript SDK to a web application, or when a Refiner survey does not appear after the SDK is installed.
---

# Install Refiner in a web app

Refiner is the in-app survey product at https://refiner.io. The official browser package is `refiner-js`.

Read `AGENTS.md` and `llms.txt` from the installed package when they are present, usually at `node_modules/refiner-js/`. Then follow the live docs:

- https://refiner.io/docs/kb/getting-started/for-agents/
- https://refiner.io/docs/kb/getting-started/quickstart/
- https://refiner.io/docs/kb/install-client/npm-package/
- https://refiner.io/docs/llms.txt

## Steps

1. Install the package with `npm install refiner-js`.
2. Load it only in browser code. In Next.js, import it inside `useEffect` or from a client-only dynamic import.
3. Ask for the Environment ID from Settings > JavaScript SDK. Pass that value to `_refiner('setProject', environmentId)`.
4. For a logged-in app, call `_refiner('identifyUser', { id, email, name })` with the current user. Add traits the survey will use for targeting.
5. Keep Refiner API keys on the server. The Environment ID can stay in frontend code.
6. Confirm that a Web App Survey is published, matches the user, and has a launch trigger. The SDK cannot create surveys.
7. Verify with Debug Mode: `_refiner('enableDebugMode')` or `?refiner_debug=true`.

## Sample apps

If the repository or package includes samples, run one of:

- `examples/vanilla`
- `examples/next-js`
- `examples/vue-js`

Each sample README lists the environment variables and the local URL.

## If no survey appears

Check the Environment ID, whether the user was identified, whether the user matches the target audience, whether the survey is published, and whether the launch trigger conditions are met. Then read https://refiner.io/docs/kb/javascript-client/test-and-debug/.
