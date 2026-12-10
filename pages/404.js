// pages/404.js
// ─────────────────────────────────────────────────────────────
// Branded not-found page.
//
// The previous behaviour was Next's bare "404: This page could not be found",
// which was the second most-viewed page on the site and offered visitors no
// way out. This version keeps them moving, and reports the requested path as a
// GA4 event so missing URLs stop being invisible: the title-only page report
// never showed which path was hit.
// ─────────────────────────────────────────────────────────────

import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Header from '../components/Header';
import QuickNav from '../components/QuickNav';
import Footer from '../components/Footer';

const DESTINATIONS = [
  { href: '/bars', label: 'Wine Bars', note: 'Where to drink tonight' },
  { href: '/wineries', label: 'Wineries', note: 'Tastings within reach of the city' },
  { href: '/stores', label: 'Wine Stores', note: 'Shops worth the trip' },
  { href: '/events', label: 'Events', note: "What's on this week" },
  { href: '/map', label: 'Wine Map', note: 'Everything, on one map' },
  { href: '/blog', label: 'Blog', note: 'Guides and seasonal picks' },
];

export default function NotFoundPage() {
  const router = useRouter();
  const missingPath = router.asPath || '';

  useEffect(() => {
    if (typeof window === 'undefined' || !missingPath) return;
    // One event per 404 view, carrying the path that was requested.
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_not_found', {
        page_path: missingPath.split('?')[0],
        page_location: window.location.href,
        page_referrer: document.referrer || '',
      });
    }
  }, [missingPath]);

  return (
    <>
      <Head>
        <title>Page not found — NYCWine.com</title>
        <meta name="robots" content="noindex, follow" />
      </Head>

      <Header />
      <QuickNav />

      <main className="stores-page">
        <div className="stores-page-header">
          <h1 className="stores-page-title">This page is not here</h1>
          <p className="stores-page-subtitle">
            {missingPath ? (
              <>
                We could not find <code>{missingPath.split('?')[0]}</code>.
              </>
            ) : (
              'We could not find that page.'
            )}{' '}
            The links below go somewhere useful.
          </p>
        </div>

        <div style={{ maxWidth: 860, margin: '0 auto', padding: '8px 24px 48px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 14,
              marginBottom: 28,
            }}
          >
            {DESTINATIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'block',
                  padding: '16px 18px',
                  border: '1px solid rgba(0,0,0,0.12)',
                  borderRadius: 12,
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <strong style={{ display: 'block', marginBottom: 4 }}>{item.label}</strong>
                <span style={{ opacity: 0.7, fontSize: 14 }}>{item.note}</span>
              </Link>
            ))}
          </div>

          <p style={{ lineHeight: 1.8 }}>
            Looking for something specific? <Link href="/search">Search the site</Link> or{' '}
            <Link href="/">start from the homepage</Link>.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
