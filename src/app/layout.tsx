import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@/styles/globals.css';
import { PortfolioProviders } from '@/components/layout/PortfolioProviders';
import { TopWhisperBar } from '@/components/layout/TopWhisperBar';
import { MenuOverlay } from '@/components/layout/MenuOverlay';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Footer } from '@/components/layout/Footer';
import { getAllProjects, getGithubStats, getSiteSettings } from '@/lib/queries/portfolio';
import { SITE_URL } from '@/lib/utils';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Arpit Dalal — Software Engineering & AI',
    template: '%s · Arpit Dalal',
  },
  description:
    'Portfolio of Arpit Dalal — CS undergraduate at VIT Pune pairing full-stack software engineering with autonomous AI agents, offline-first BLE mesh systems, and peer-reviewed research.',
  icons: {
    icon: '/brand/favicon.svg',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, projects, gh] = await Promise.all([
    getSiteSettings(),
    getAllProjects(),
    getGithubStats(),
  ]);

  return (
    <html lang="en" className="dark">
      <body
        className="bg-[#0B0D10] text-[#F4F5F7] antialiased"
        suppressHydrationWarning
      >
        <PortfolioProviders>
          {/* Ambient GPU-friendly radial glow & analog grain overlay */}
          <div className="ambient-bleed-layer" aria-hidden="true" />
          <div className="grain-overlay" aria-hidden="true" />

          <TopWhisperBar
            ownerName={settings.owner_name}
            availabilityLabel={settings.availability_label}
          />

          <main id="main-content" className="relative z-10 min-h-dvh">
            {children}
          </main>

          <Footer settings={settings} latestSha={gh.latest_sha} />

          <MenuOverlay settings={settings} />
          <CommandPalette projects={projects} settings={settings} />
          <CustomCursor />

          <Toaster
            position="bottom-center"
            toastOptions={{
              className: '!surface-glass-strong !text-[#F4F5F7] !border-white/15',
            }}
          />
          <SpeedInsights />
        </PortfolioProviders>
      </body>
    </html>
  );
}
