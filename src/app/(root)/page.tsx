import type { Metadata } from 'next';

import { absoluteUrl, assetPath, homePath } from '@/lib/urls';

// A static export has no server, so `/` cannot redirect with an HTTP status.
// The page picks Italian for browsers set to Italian and English otherwise
// (the default), with a meta refresh and plain links as fallbacks.

export const metadata: Metadata = {
  title: 'Claudio Carchietti',
  alternates: { canonical: absoluteUrl(homePath('en')) },
};

const en = assetPath(homePath('en'));
const it = assetPath(homePath('it'));
const script = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';location.replace(/^it\\b/i.test(l)?${JSON.stringify(it)}:${JSON.stringify(en)});})();`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${en}`} />
      </noscript>
      <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
        <p>
          <a href={en}>English</a> · <a href={it}>Italiano</a>
        </p>
      </main>
    </>
  );
}
