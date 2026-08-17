import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ScrollToTop } from '@/components/site/scroll-to-top';
import { PageTransition } from '@/components/site/page-transition';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nikitausov-clinic.example'),
  title: 'Nikita Usov Medical Clinic | Premium Private Healthcare',
  description:
    'Nikita Usov Medical Clinic delivers premium private healthcare with world-class physicians, advanced diagnostic technology, and compassionate, personalized care.',
  keywords: [
    'private medical clinic',
    'healthcare',
    'doctors',
    'appointment booking',
    'medical imaging',
    'Nikita Usov',
  ],
  openGraph: {
    title: 'Nikita Usov Medical Clinic | Premium Private Healthcare',
    description:
      'World-class physicians, advanced diagnostic technology, and compassionate, personalized care.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans selection:bg-primary/20">
        <Navbar />
        <PageTransition>
          <main className="min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
