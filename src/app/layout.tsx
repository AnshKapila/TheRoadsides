import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

import Header from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL('https://the-roadsides.vercel.app'),
  title: {
    default: "The Roadsides | Vibrant Walkable Roadsides Foundation",
    template: "%s | The Roadsides"
  },
  description: "The Roadsides is a Section 8 Not-For-Profit based in Faridabad, India, dedicated to urban ecological restoration, waste management, and citizen-led environmental action.",
  openGraph: {
    title: "The Roadsides",
    description: "Transforming urban environments through ecological restoration and citizen-led action.",
    url: "https://the-roadsides.vercel.app",
    siteName: "The Roadsides",
    images: [{ url: "/hero-bg.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} min-h-screen flex flex-col bg-[var(--paper)] text-[var(--charcoal)] overflow-x-hidden`}>
        <Header />

        {/* Main Content */}
        <main className="flex-grow">
          
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              "name": "The Roadsides (Vibrant Walkable Roadsides Foundation)",
              "url": "https://the-roadsides.vercel.app",
              "logo": "https://the-roadsides.vercel.app/logo.png",
              "description": "A Section 8 Not-For-Profit in Faridabad, Haryana, India, focused on urban ecological restoration, waste management, and environmental awareness.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Faridabad",
                "addressRegion": "Haryana",
                "addressCountry": "IN"
              },
              "founder": {
                "@type": "Person",
                "name": "Seema Chowdhry Dhawan",
                "jobTitle": "Founder"
              }
            })
          }}
        />
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[var(--charcoal)] text-[var(--paper)] py-[96px] pb-[32px]">
          <div className="container mx-auto px-[32px] max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[48px] mb-[64px]">
              <div className="md:col-span-2">
                <Link href="/" className="inline-block mb-[24px]">
                  <Image src="/logo.png" alt="The Roadsides Logo" width={48} height={48} className="object-contain" />
                </Link>
                <p className="text-[var(--paper)]/60 max-w-sm leading-[1.65] text-[16px]">
                  The Roadsides Vibrant Walkable Roadsides Foundation. Section 8 registered, 2024. Faridabad, Haryana.
                </p>
              </div>
              <div>
                <h4 className="text-[var(--paper)] font-bold mb-[24px] tracking-[0.01em] uppercase text-[12px]">Explore</h4>
                <ul className="flex flex-col gap-[16px]">
                  <li><Link href="/about" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">About</Link></li>
                  <li><Link href="/founder" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">Founder</Link></li>
                  <li><Link href="/book" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">The Book</Link></li>
                  <li><Link href="/insights" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">Insights & Journey</Link></li>
                  <li><Link href="/gallery" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">Gallery</Link></li>
                  <li><Link href="/contact" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[var(--paper)] font-bold mb-[24px] tracking-[0.01em] uppercase text-[12px]">Connect</h4>
                <ul className="flex flex-col gap-[16px] mb-[32px]">
                  <li><a href="mailto:team@theroadsides.co.in" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">team@theroadsides.co.in</a></li>
                  <li><a href="https://www.linkedin.com/company/the-roadsides/" target="_blank" rel="noopener noreferrer" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">LinkedIn</a></li>
                  <li><a href="https://www.youtube.com/@TheRoadsides-w9r" target="_blank" rel="noopener noreferrer" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">YouTube</a></li>
                  <li><a href="https://www.facebook.com/people/The-Roadsides/61563980740751/" target="_blank" rel="noopener noreferrer" className="text-[var(--paper)]/70 hover:text-[var(--primary-green)] transition-colors font-medium text-[16px]">Facebook</a></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center pt-[32px] border-t border-[var(--paper)]/10 text-[12px] font-medium text-[var(--paper)]/40 tracking-wide">
              <div>&copy; {new Date().getFullYear()} Vibrant Walkable Roadsides Foundation. All rights reserved.</div>
              <div className="flex gap-[24px] mt-[16px] md:mt-0">
                <a href="#" className="hover:text-[var(--paper)] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[var(--paper)] transition-colors">Terms of Use</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
