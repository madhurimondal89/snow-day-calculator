import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Snowflake, ChevronRight, Home, CloudSnow, MapPin, ArrowRight, HelpCircle, Compass, ThermometerSnowflake } from 'lucide-react';
import { WeatherMapLazy } from '@/components/map/WeatherMapLazy';
import { AdSenseBanner } from '@/components/ads/AdSenseBanner';
import { POPULAR_CITIES } from '@/lib/location/cities';

export const revalidate = 900;

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://snowdaycalculatorfree.com').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Snow Forecast — Snowfall & Winter Weather Forecast',
  description:
    'Real-time snow forecast, snowfall accumulation maps, precipitation radar, and winter storm projections powered by open meteorological data.',
  alternates: {
    canonical: `${siteUrl}/snow-forecast`,
  },
  openGraph: {
    title: 'Snow Forecast — Snowfall & Winter Weather Forecast',
    description:
      'Real-time snow forecast, snowfall accumulation maps, precipitation radar, and winter storm projections powered by open meteorological data.',
    url: `${siteUrl}/snow-forecast`,
    siteName: 'Snow Day Calculator Free',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Snow Forecast — Snowfall & Winter Weather Forecast',
    description: 'Real-time snow forecast and snowfall accumulation maps.',
  },
};

const TOP_WINTER_HUBS = POPULAR_CITIES.filter((c) =>
  ['new-york', 'chicago', 'london', 'toronto', 'oslo', 'helsinki', 'stockholm', 'tokyo'].includes(c.slug)
);

export default function SnowForecastPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Snow Forecast',
        item: `${siteUrl}/snow-forecast`,
      },
    ],
  };

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem 1.25rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: '1.5rem',
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Home size={13} /> <span>Home</span>
        </Link>
        <ChevronRight size={13} />
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Snow Forecast</span>
      </nav>

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.03em', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <CloudSnow size={30} style={{ color: 'var(--accent-primary)' }} /> Winter Snow Forecast & Live Radar
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.4rem', maxWidth: '750px' }}>
          Interactive snowfall accumulation maps, forecast precipitation overlays, and temperature heatmaps tracking upcoming winter storm trajectories.
        </p>
      </div>

      {/* Interactive Map */}
      <WeatherMapLazy height="600px" defaultLayer="precipitation" />

      {/* Ad Placement */}
      <div style={{ margin: '2.5rem 0' }}>
        <AdSenseBanner slot="7021668643" />
      </div>

      {/* Snow Day Hubs Directory */}
      <div style={{ marginTop: '3.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.25rem' }}>
          Major Winter Forecast Hubs
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {TOP_WINTER_HUBS.map((c) => (
            <Link
              key={c.slug}
              href={`/snow-day-calculator/${c.slug}`}
              className="glass-card"
              style={{
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{c.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.region}, {c.country}</div>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                Calculate →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* How to Read the Snow Forecast & Winter Radar Guide */}
      <section className="glass-panel" style={{ marginTop: '3.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <ThermometerSnowflake size={22} style={{ color: 'var(--accent-primary)' }} />
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800 }}>How to Read Our Live Snow Forecast &amp; Radar Map</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              1. Snowfall Accumulation vs. Liquid Precipitation
            </h3>
            <p>
              Winter storms often transition between rain, sleet, freezing rain, and heavy snow depending on the 0°C (32°F) freezing line. Use the <strong>Snow</strong> and <strong>Precipitation</strong> layer toggles on the interactive radar map above to inspect where frozen precipitation is expected to accumulate versus where warmer boundary layers will keep precipitation liquid.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              2. Tracking Storm Trajectories &amp; Wind Gusts
            </h3>
            <p>
              Lake-effect snow bands and coastal nor&apos;easters depend heavily on wind direction and sustained speeds. Switch to the <strong>Wind</strong> and <strong>Temperature</strong> overlays to identify cold air advection, blowing snow hazards, and rapid temperature drops that turn wet roads into black ice before the morning commute.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              3. Converting Forecast Data into School Closure Risk
            </h3>
            <p>
              Raw snowfall totals alone do not determine whether schools close. Overnight timing (10:00 PM to 7:00 AM), municipal snow-clearing capacity, and freezing rain glazing play a major role. Click any major winter hub above or visit our <Link href="/snow-day-calculator" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Snow Day Calculator</Link> to calculate localized cancellation odds.
            </p>
          </div>
        </div>
      </section>

      {/* Snow Forecast FAQ & Schema */}
      <section style={{ marginTop: '3rem' }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How often is the snow forecast and radar map updated?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Our meteorological data refreshes automatically every 15 minutes from open-access numerical weather prediction models including MET Norway, Open-Meteo, and NOAA NWS.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What is the difference between the Snow layer and Precipitation layer?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'The Precipitation layer displays total forecast rain and melted-equivalent moisture, while the Snow layer isolates solid snowfall accumulation and winter storm bands.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I check snowfall accumulation for my exact town or ZIP code?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. You can search for any city or ZIP code using the search bar on the map or inside the Snow Day Calculator to see localized hourly snowfall and closure probability.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Why does freezing rain cause more school closures than light snow?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Even 0.1 to 0.25 inches of freezing rain coats roads and power lines in slick ice, making school bus travel unsafe regardless of snow plow availability.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Are these snow forecasts official school closure alerts?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No. Our forecasts and snow day percentages are informational weather estimates. Always confirm official delays or cancellations directly with your local school district.',
                  },
                },
              ],
            }),
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <HelpCircle size={22} style={{ color: 'var(--accent-primary)' }} />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Snow Forecast Frequently Asked Questions</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {[
            {
              q: 'How often is the snow forecast and radar map updated?',
              a: 'Our meteorological data refreshes every 15 minutes from open-access numerical weather prediction models including MET Norway, Open-Meteo, and NOAA NWS.',
            },
            {
              q: 'What is the difference between the Snow layer and Precipitation layer?',
              a: 'The Precipitation layer displays total forecast moisture, while the Snow layer isolates solid snowfall accumulation and winter storm bands.',
            },
            {
              q: 'Can I check snowfall accumulation for my exact town or ZIP code?',
              a: 'Yes. Search any city or ZIP code on the map or inside the Snow Day Calculator to view localized hourly snowfall and school closure risk.',
            },
            {
              q: 'Why does freezing rain cause more school closures than light snow?',
              a: 'Even small amounts of freezing rain coat roads and bus routes in black ice, creating hazardous morning commute conditions.',
            },
            {
              q: 'Are these snow forecasts official school closure alerts?',
              a: 'No. Forecasts and probabilities are weather-based estimates for planning purposes. Always verify official announcements with your school district.',
            },
          ].map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.45rem' }}>{item.q}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
