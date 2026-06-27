"use client";

import { useEffect } from "react";

interface AdBannerProps {
  adSlot: string;
  adFormat?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  fullWidthResponsive?: boolean;
}

// Déclaration globale pour TypeScript afin d'éviter l'erreur sur "adsbygoogle"
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdBanner({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
}: AdBannerProps) {
  useEffect(() => {
    try {
      // Initialise l'annonce dès que le composant est injecté dans le DOM
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("Erreur lors du chargement de l'annonce AdSense:", error);
    }
  }, []);

  return (
    <div className="w-full overflow-hidden my-4 flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-9258859375073356" // 👈 Remplace aussi ici !
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
