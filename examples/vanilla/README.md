# Vanilla JavaScript sample

This is the smallest browser sample for `refiner-js`. It loads the local package from the repository root.

## Configure

```sh
cp .env.example .env.local
```

Set `VITE_REFINER_ENVIRONMENT_ID` to the Environment ID from **Settings > JavaScript SDK**.

Optionally set `VITE_REFINER_SURVEY_ID` if you want the sample to launch a survey with `showForm`.

## Run

From this directory:

```sh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Verify

1. With no Environment ID, the page asks you to set `VITE_REFINER_ENVIRONMENT_ID`.
2. With an Environment ID, the page reports that Refiner loaded and the sample user was identified.
3. After the SDK loads, the sample turns on Debug Mode. The Refiner Debug Panel should appear. You can also open [http://localhost:5173/?refiner_debug=true](http://localhost:5173/?refiner_debug=true).
4. A survey appears only if a published survey matches this sample user, or if you set a Survey ID and click **Show survey for testing**.

The sample identifies this user:

- id: `sample-user-1`
- email: `jane@example.com`
- name: `Jane Doe`

Use a private window when you repeat the test.

## Production build

```sh
npm run build
npm run preview
```
