import React from 'react';
import { Metadata } from 'next';
import { Layers, Info, ShieldCheck, HelpCircle, Compass } from 'lucide-react';
import Link from 'next/link';
import { WeatherMapLazy } from '@/components/map/WeatherMapLazy';
import { AdSenseBanner } from '@/components/ads/AdSenseBanner';

export const metadata: Metadata = {
  title: 'Interactive Weather Map & Live Radar',
  description:
    'Explore global forecast precipitation, temperature heatmaps, wind speed vectors, cloud cover, and AQI air quality on our interactive high-resolution weather map.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://snowdaycalculatorfree.com'}/weather-map`,
  },
};

export default function WeatherMapPage() {
  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem 1.25rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Layers size={28} style={{ color: 'var(--accent-primary)' }} /> Live Weather Map & Forecast Radar
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
          Real-time interactive weather visualization. Toggle layers for forecast precipitation, temperature, wind vectors, clouds, and air quality. Click anywhere on the map to inspect localized meteorological data.
        </p>
      </div>

      {/* Main Full Height Map */}
      <WeatherMapLazy height="680px" initialZoom={4} />

      {/* Ad Placement */}
      <div style={{ margin: '2.5rem 0' }}>
        <AdSenseBanner slot="7021668643" />
      </div>

      {/* Map Information & Data Compliance Notice */}
      <div
        className="glass-panel"
        style={{
          marginTop: '2rem',
          padding: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            <Info size={16} style={{ color: 'var(--accent-primary)' }} /> Layer Information & Integrity
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            All precipitation visualizations represent simulated numerical forecast accumulation models. We transparently label this as <strong>Forecast Precipitation</strong> rather than claiming instantaneous raw military radar where open real-time radar data streams are unavailable.
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            <ShieldCheck size={16} style={{ color: 'var(--brand-emerald)' }} /> Map Source Attribution
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Vector tile geometries rendered via <strong>OpenFreeMap</strong> based on cartographic contributions by <strong>OpenStreetMap</strong> contributors. Meteorological models supplied by <strong>MET Norway</strong> and <strong>Open-Meteo</strong>.
          </p>
        </div>
      </div>

      {/* Weather Map Guide & FAQ */}
      <section className="glass-panel" style={{ marginTop: '2.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Compass size={20} style={{ color: 'var(--accent-primary)' }} />
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Using the Interactive Weather Map Layers</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Precipitation &amp; Snow Overlays
            </h3>
            <p>
              Select the <strong>Snow</strong> or <strong>Precipitation</strong> layer to track incoming winter storms, rain-snow lines, and heavy moisture bands across North America, Europe, and Asia. Click anywhere on the map to inspect exact coordinates.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Temperature, Wind &amp; Air Quality (AQI)
            </h3>
            <p>
              Toggle <strong>Temperature</strong> heatmaps to spot sub-freezing air masses, <strong>Wind</strong> vectors to monitor gusts and drifting snow, and <strong>Air Quality</strong> to check particulate conditions before outdoor travel.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Check Local Snow Day Odds
            </h3>
            <p>
              Spotted an incoming storm over your region? Head to our <Link href="/snow-day-calculator" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Snow Day Calculator</Link> or browse <Link href="/weather" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>City Weather Forecasts</Link> for detailed hourly breakdowns.
            </p>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2.5rem' }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Which weather layers are available on the interactive map?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'You can switch between Snow, Forecast Precipitation, Temperature, Wind Speed, Cloud Cover, and Air Quality (AQI) overlays in real time.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How do I check the weather for a specific point on the map?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Click or tap anywhere on the map, or use the built-in location search box to jump directly to any city or coordinate.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Where does the weather map data come from?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Basemaps use OpenFreeMap and OpenStreetMap vector tiles, while atmospheric overlays and point forecasts are powered by MET Norway and Open-Meteo.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Why does the map stay bright when the website is in dark mode?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'The map defaults to a clear OpenStreetMap light style so roads, city labels, and weather overlays remain easy to read, though you can manually switch map tile styles anytime.',
                  },
                },
              ],
            }),
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <HelpCircle size={20} style={{ color: 'var(--accent-primary)' }} />
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Weather Map FAQ</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {[
            {
              q: 'Which weather layers are available on the interactive map?',
              a: 'You can switch between Snow, Forecast Precipitation, Temperature, Wind Speed, Cloud Cover, and Air Quality (AQI) overlays.',
            },
            {
              q: 'How do I check the weather for a specific point on the map?',
              a: 'Click anywhere on the map or use the built-in search bar to jump to any city or coordinate.',
            },
            {
              q: 'Where does the weather map data come from?',
              a: 'Basemaps use OpenFreeMap and OpenStreetMap vector tiles, while meteorological layers are powered by MET Norway and Open-Meteo.',
            },
            {
              q: 'Can I change the map tile style?',
              a: 'Yes. Use the map style toggle button on the right side of the map to switch between Light, Streets, and Dark map tiles.',
            },
          ].map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.4rem' }}>{item.q}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
