"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { onCLS, onFCP, onLCP, onTTFB } from "web-vitals/attribution";

export function WebVitals() {
  // 1. Next.js hook: `attribution` is undefined even though
  //    `experimental.webVitalsAttribution` is configured in next.config.ts
  useReportWebVitals((metric) => {
    console.log(
      `[useReportWebVitals] ${metric.name}`,
      "attribution:",
      (metric as { attribution?: unknown }).attribution
    );
  });

  // 2. web-vitals attribution build used directly: `attribution` is populated
  useEffect(() => {
    const report = (metric: { name: string; attribution: unknown }) => {
      console.log(
        `[web-vitals/attribution] ${metric.name}`,
        "attribution:",
        metric.attribution
      );
    };
    onCLS(report);
    onFCP(report);
    onLCP(report);
    onTTFB(report);
  }, []);

  return null;
}
