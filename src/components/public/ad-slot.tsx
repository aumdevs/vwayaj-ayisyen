"use client";

import { useEffect } from "react";

/**
 * Reserved Google AdSense space. Renders nothing until AdSense is approved
 * for this site and the environment variables are set in Vercel:
 *   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
 *   NEXT_PUBLIC_ADSENSE_SLOT_HOME=<slot id for the home page>
 *   NEXT_PUBLIC_ADSENSE_SLOT_NEWS=<slot id for the news list>
 *   NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE=<slot id inside a news article>
 * Placements sit between sections, away from navigation buttons, so people
 * do not tap ads by accident.
 */
export type AdPlacement = "home" | "news" | "article";

const SLOT_BY_PLACEMENT: Record<AdPlacement, string | undefined> = {
  home: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME,
  news: process.env.NEXT_PUBLIC_ADSENSE_SLOT_NEWS,
  article: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ placement }: { placement: AdPlacement }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "ca-pub-4293162932553582";
  const slot = SLOT_BY_PLACEMENT[placement]?.trim();
  const enabled = Boolean(client && /^ca-pub-\d+$/.test(client) && slot && /^\d+$/.test(slot));

  useEffect(() => {
    if (!enabled || !client) return;
    const scriptId = "google-adsense-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
      document.head.appendChild(script);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // AdSense not ready yet; the reserved space simply stays empty.
    }
  }, [client, enabled]);

  if (!enabled) return null;

  return (
    <aside aria-label="Piblisite" className="ad-slot">
      <ins
        className="adsbygoogle"
        data-ad-client={client}
        data-ad-format="auto"
        data-ad-slot={slot}
        data-full-width-responsive="true"
        style={{ display: "block" }}
      />
    </aside>
  );
}
