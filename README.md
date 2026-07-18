# webVitalsAttribution has no effect on useReportWebVitals

`experimental.webVitalsAttribution` is set in `next.config.ts`, but the metrics
reported by `useReportWebVitals` never include the `attribution` property.
On the same page, the attribution build of the `web-vitals` library used
directly does populate it.

## Steps

```bash
npm install
npm run dev
```

1. Open http://localhost:3000 with the browser console open.
2. Click anywhere on the page (flushes LCP/INP), then switch tabs once (flushes CLS).
3. Compare the logs:

```
[useReportWebVitals] LCP attribution: undefined
[web-vitals/attribution] LCP attribution: {element: 'html>body>main>h1', ...}
```

Note that `next dev` does list the option under "Experiments (use with
caution)" on boot, so the config is accepted. It just never reaches the hook.

## Relevant files

- `next.config.ts` sets `experimental.webVitalsAttribution: ["CLS", "LCP", "FCP", "TTFB", "INP"]`
- `app/web-vitals.tsx` logs metrics from both `useReportWebVitals` and `web-vitals/attribution`
