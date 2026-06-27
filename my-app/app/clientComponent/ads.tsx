"use client";

import { useEffect, useRef } from "react";

interface AdBannerProps {
  adSlot: string;
  adFormat?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  fullWidthResponsive?: boolean;
}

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
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // On attend que le composant soit bien présent et visible dans le DOM
    if (adRef.current && adRef.current.offsetWidth > 0) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.error("Erreur AdSense:", error);
      }
    }
  }, []);

  return (
    /* On donne une hauteur minimale (ex: min-h-[100px] ou min-h-[250px]) 
      et on s'assure que le bloc prend toute la largeur disponible (w-full).
    */
    <div className="w-full min-h-[100px] overflow-hidden my-4 flex justify-center bg-gray-50/50">
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minWidth: "250px" }}
        data-ad-client="ca-pub-9258859375073356" // 👈 Ton ID éditeur
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
