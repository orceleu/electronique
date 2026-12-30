"use client";

import { useEffect, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { GoogleAnalytics } from "@next/third-parties/google";
import MetaPixel from "./MetaPixel";
import {
  getConsentState,
  getServerConsentState,
  startConsent,
  subscribeConsent,
} from "../lib/consent";

const ConsentBanner = dynamic(() => import("./ConsentBanner"), { ssr: false });

/** The only place that loads trackers: nothing is loaded before a yes. */
export default function ConsentManager() {
  const { analytics, marketing, bannerOpen } = useSyncExternalStore(
    subscribeConsent,
    getConsentState,
    getServerConsentState,
  );

  useEffect(() => {
    startConsent();
  }, []);

  return (
    <>
      {analytics && <GoogleAnalytics gaId="G-PGV109QGSL" />}
      {marketing && <MetaPixel />}
      {bannerOpen && <ConsentBanner />}
    </>
  );
}
