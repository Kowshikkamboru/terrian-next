import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/layout/site-shell';
import { StoreProvider } from '@/context/store-context';

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const bodyFont = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata = {
  metadataBase: new URL('https://eco-fitdaily.example.com'),
  title: 'Eco-Fit Daily | Sustainable activewear built for fandom culture',
  description:
    'Eco-Fit Daily is your home for zero-plastic activewear, customization flows, and fandom-led capsule drops.',
  openGraph: {
    title: 'Eco-Fit Daily',
    description: 'Sustainable drops, custom fits, and premium organic fabrics for modern street-activewear.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${displayFont.variable} ${bodyFont.variable} font-sans`}>
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
