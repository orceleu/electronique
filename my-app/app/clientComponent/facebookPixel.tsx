"use client";
import { useEffect } from "react";
import Script from "next/script";
import Image from "next/image";
import { usePathname } from "next/navigation";
export default function FacebookPixel() {
  const pathname = usePathname();

  useEffect(() => {
    // Vérifie que fbq est bien chargé
    if (typeof window.fbq !== "function") return;

    // Par défaut : track PageView

    if (pathname === "/") {
      window.fbq("track", "PageView");
    } else if (pathname === "/auth/checkout-success") {
      window.fbq("track", "Purchase", {
        value: 14.99, // 💰 Montant de l’achat
        currency: "USD",
      });
    } else if (pathname === "/calculators") {
      window.fbq("track", "ViewContent");
    } else if (pathname === "/schematics") {
      window.fbq("track", "ViewContent");
    } else if (pathname === "/components") {
      window.fbq("track", "ViewContent");
    } else if (pathname === "/courses/videos") {
      window.fbq("track", "ViewContent");
    }
  }, [pathname]);

  return (
    <>
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '989596490183749');
          `,
        }}
      />

      <noscript>
        <Image
          height={1}
          width={1}
          alt="facebook-pixel"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=989596490183749&ev=PageView&noscript=1"
        />
      </noscript>
    </>
  );
}
