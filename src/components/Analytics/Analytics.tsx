'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useCallback, useEffect, useRef } from 'react';

// Cookieless, anonymous page-view counts with GoatCounter (https://www.goatcounter.com).
// No cookies or personal data, so no consent banner is needed. Disabled when no code is configured.
const CODE = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE ?? '';

interface GoatCounter {
  count: (vars: { path: string; title?: string; event?: boolean }) => void;
}

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/** Attribute that marks links whose clicks are counted as events, e.g. CV downloads. */
const TRACK_CLICK_ATTRIBUTE = 'data-goatcounter-click';

export function Analytics() {
  const pathname = usePathname();
  const lastCounted = useRef<string | null>(null);

  // count.js is loaded with no_onload: every page view (first load and client-side navigations) is counted here.
  const countPageView = useCallback(() => {
    const path = window.location.pathname;
    if (!window.goatcounter || lastCounted.current === path) return;
    lastCounted.current = path;
    window.goatcounter.count({ path, title: document.title });
  }, []);

  useEffect(() => {
    if (CODE) countPageView();
  }, [pathname, countPageView]);

  // One delegated listener, so links rendered after a client-side navigation are counted too.
  useEffect(() => {
    if (!CODE) return;
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest(`[${TRACK_CLICK_ATTRIBUTE}]`);
      const name = target?.getAttribute(TRACK_CLICK_ATTRIBUTE);
      if (name) window.goatcounter?.count({ path: name, event: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!CODE) return null;

  return (
    <Script
      src="https://gc.zgo.at/count.js"
      strategy="afterInteractive"
      data-goatcounter={`https://${CODE}.goatcounter.com/count`}
      data-goatcounter-settings='{"no_onload": true, "no_events": true}'
      onLoad={countPageView}
    />
  );
}
