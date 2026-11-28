import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Eenzee Pharma | The another name of Quality products',
  description:
    'Eenzee Pharma is an international-standard pharmaceutical corporation dedicated to advancing poultry healthcare, livestock and bovine veterinary solutions, and human therapeutics through innovation and uncompromised quality.',
  keywords: [
    'Eenzee Pharma',
    'Pharmaceutical Company Pakistan',
    'Poultry Healthcare',
    'Livestock Medicine',
    'Veterinary Pharmaceuticals',
    'Human Healthcare Medicine',
    'cGMP Pharmaceutical Manufacturer',
    'The another name of Quality products'
  ],
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans min-h-screen flex flex-col bg-white text-slate-900 selection:bg-emerald-500 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
