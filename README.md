# Aero Scout

Aero Scout pairs a public-facing overview of the Aero Scout X agricultural
mapping concept with a mock operations dashboard. Both are prototypes; the
dashboard is not connected to an aircraft.
The shared brand mark and source for the interface palette is
`frontend/public/AeroScout2.svg`.

## Run locally

Start the mock API in one terminal from the project root:

```powershell
npm --prefix backend run dev
```

Start the Vite website in a second terminal:

```powershell
npm --prefix frontend run dev
```

Open the local URL printed by Vite. The public website is at `/`; the
operations preview is at `/operations`. The frontend proxies `/api` requests
to the local mock API on port 3001.

Alternatively, start Vite from `frontend\` and run `npm run dev:api` in a
second terminal.

## Checks

```powershell
npm --prefix backend test
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Prototype boundaries

- Dashboard telemetry, mission records, maintenance entries and usage totals
  are generated demo data. They are not aircraft or sensor readings.
- The field graphic uses a schematic local grid, not GPS coordinates or
  navigation guidance.
- Saving a mission creates a draft in the mock API's memory. It does not send
  a command to a drone and is cleared when the API restarts.
- The public site's endurance, coverage, mass and image-detail figures are
  concept targets or projections from the supplied reference. Confirm them
  against test records before relying on or publishing them as measured
  performance.
- The availability section is informational only. There is no checkout,
  order management, payment processing, imagery processing or live telemetry.

Before any real integration, define and validate the aircraft/API contract,
sensor calibration and units, operator roles, audit trail, alert thresholds,
and applicable safety and regulatory requirements.
