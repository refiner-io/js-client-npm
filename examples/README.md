# Refiner sample apps

These apps show how to load `refiner-js` in a browser application. Each sample depends on the package in this repository through `file:../..`.

| Sample | Use it for | Local URL |
| --- | --- | --- |
| [vanilla](./vanilla/) | The smallest browser install | http://localhost:5173 |
| [next-js](./next-js/) | Next.js App Router, client-only loading | http://localhost:3000 |
| [vue-js](./vue-js/) | Vue 3 with Vite | http://localhost:5174 |

## Before you start

1. Create or open a Refiner account at [https://app.refiner.io](https://app.refiner.io).
2. Copy the Environment ID from **Settings > JavaScript SDK**.
3. Optionally copy a Survey ID from the survey editor if you want to launch a survey from the sample with `showForm`.

Each sample reads those values from a local env file. The sample README names the variables.

## What success looks like

- The page explains the current SDK status.
- After the Environment ID is set, the page reports that Refiner loaded and the sample user was identified.
- Opening the page with `?refiner_debug=true` shows the Refiner Debug Panel.
- A survey appears only when a matching published survey exists, or when you launch a Manual survey with a Survey ID.

Installing the SDK is not enough to display a survey. See the [Quickstart](https://refiner.io/docs/kb/getting-started/quickstart/).
