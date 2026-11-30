import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, BookOpen, ExternalLink, User } from "lucide-react";

export const metadata = {
  title: "About Our Foundation | The Roadsides",
  description: "Learn about The Roadsides' mission, our founder Seema Chowdhry Dhawan, 'Baby Steps to Green Revolution', and our citizen-led model for sustainable urban ecosystems.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col pt-24 min-h-screen bg-[var(--paper)]">
      {/* Page Header */}
      <section className="bg-[var(--paper)] border-b border-[var(--line)] py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <span className="w-3 h-3 rounded-[3px] group bg-[var(--primary-green)]" />
            <span className="text-[var(--charcoal)] font-semibold text-[14px]">About Us</span>
          </div>
          <h1 className="text-[48px] font-bold tracking-[-0.01em] leading-[1.15] text-[var(--charcoal)] mb-[24px]">
            Our Mission & Vision
          </h1>
          <p className="text-[24px] font-medium leading-[1.45] text-[var(--primary-green)] italic max-w-3xl">
            &quot;Transforming neglected urban spaces into thriving ecological micro-systems, one roadside at a time.&quot;
          </p>
        </div>
      </section>

      {/* Main Content: Mission & Philosophy */}
      <section className="py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px]">
            <div className="flex flex-col gap-[32px] text-[16px] leading-[1.65] text-[var(--charcoal)]">
              <div>
                <h2 className="text-[32px] font-bold text-[var(--charcoal)] leading-[1.2] mb-[24px]">The Problem We See</h2>
                <p className="mb-[24px]">
                  As our cities rapidly expand, vast tracts of land along our roadsides are left barren, neglected, or turned into informal dumping grounds. These micro-environments are often the first thing citizens see every day, yet they remain devoid of ecological value.
                </p>
                <p>
                  Large-scale forestry projects are essential, but true urban transformation requires hyperlocal interventions. We need green spaces where we live, commute, and work.
                </p>
              </div>

              <div>
                <h2 className="text-[32px] font-bold text-[var(--charcoal)] leading-[1.2] mb-[24px]">Our Approach</h2>
                <p className="mb-[24px]">
                  The Roadsides operates on the philosophy of &quot;Baby Steps to Green Revolution.&quot; We don&apos;t just plant saplings and walk away. Our model is built on continuous nurturing, community ownership, and sustained impact.
                </p>
                <ul className="list-disc pl-[24px] flex flex-col gap-[12px]">
                  <li><strong>Strategic Planting:</strong> Identifying neglected roadsides and planting native, resilient species.</li>
                  <li><strong>Continued Nurturing:</strong> Ensuring high survival rates through regular maintenance, watering, and protection.</li>
                  <li><strong>Community Integration:</strong> Partnering with local schools, colleges, and civic groups to foster long-term stewardship.</li>
                  <li><strong>Circular Economy:</strong> Integrating zero-waste and textile recycling practices into our environmental drives.</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-[32px]">
              <div className="aspect-[4/3] bg-[var(--paper)] rounded-[3px] flex items-center justify-center overflow-hidden relative border border-[var(--line)]">
                <Image src="/gallery/gallery_103.jpg" alt="Community planting drive" fill className="object-cover" unoptimized />
              </div>
              <div className="aspect-[4/3] bg-[var(--paper)] rounded-[3px] flex items-center justify-center overflow-hidden relative border border-[var(--line)]">
                <Image src="/gallery/gallery_107.jpg" alt="Sapling nurturing" fill className="object-cover" unoptimized />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Meet the Founder */}
      <section className="py-[64px] px-[32px] bg-[var(--paper)] border-t border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-[360px] w-full">
                <div className="aspect-[4/5] rounded-[3px] overflow-hidden relative border border-[var(--line)] shadow-lg bg-white">
                  <Image
                    src="/founder.jpg"
                    alt="Seema Chowdhry Dhawan, Founder of The Roadsides"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                </div>
                <div className="mt-[16px] text-center lg:text-left">
                  <div className="font-bold text-[18px] text-[var(--charcoal)]">Seema Chowdhry Dhawan</div>
                  <div className="text-[14px] text-[var(--brick)] font-medium">Founder & Managing Trustee, The Roadsides</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <span className="w-3 h-3 rounded-[3px] bg-[var(--brick)]" />
                <span className="text-[var(--charcoal)] font-semibold text-[14px] uppercase tracking-wider">Meet Our Founder</span>
              </div>
              
              <h2 className="text-[36px] md:text-[44px] font-bold text-[var(--charcoal)] leading-[1.15] mb-[16px]">
                Seema Chowdhry Dhawan
              </h2>

              <p className="text-[18px] md:text-[20px] font-medium text-[var(--primary-green)] italic mb-[20px] leading-[1.4]">
                &quot;Change does not begin with an army of people; it begins with one person deciding to walk.&quot;
              </p>

              <p className="text-[16px] text-[var(--muted)] leading-[1.7] mb-[20px]">
                The Roadsides began not from a boardroom or an institutional mandate, but with Seema taking personal responsibility for the neglected dirt tracks and barren roadsides in her neighborhood. What began with clearing roadside debris and planting native saplings has blossomed into a citizen movement recognized by the United Nations Environment Programme, IamSMEofIndia, and academic institutions across the NCR.
              </p>

              <p className="text-[16px] text-[var(--muted)] leading-[1.7] mb-[32px]">
                Her focus bridges grassroots ground action with strategic policy, helping MSMEs, schools, and civic bodies connect air, water, and soil quality directly to their everyday choices.
              </p>

              <Link
                href="/founder"
                className="group inline-flex items-center gap-[8px] justify-center bg-[var(--charcoal)] text-white font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--primary-green)] hover:text-[var(--charcoal)] transition-all duration-300 text-[16px] min-h-[44px]"
              >
                <span>Read Full Founder Profile</span>
                <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
                  <User className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
                  <User className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: The Philosophy & The Book */}
      <section className="py-[64px] px-[32px] bg-[var(--paper)] border-t border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] items-center">
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative group max-w-[340px] w-full">
                <div className="relative aspect-[3/4] w-full rounded-[3px] overflow-hidden shadow-2xl border border-[var(--line)] bg-white">
                  <Image
                    src="/book-cover.jpg"
                    alt="Baby Steps to Green Revolution Book Cover"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[var(--charcoal)] text-white text-[12px] font-semibold px-[16px] py-[8px] rounded-[3px] shadow-lg border border-[var(--line)]/30 flex items-center gap-[6px]">
                  <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]" />
                  <span>Asia & World Records Honor</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <span className="w-3 h-3 rounded-[3px] bg-[var(--primary-green)]" />
                <span className="text-[var(--charcoal)] font-semibold text-[14px] uppercase tracking-wider">The Framework & The Book</span>
              </div>

              <h2 className="text-[36px] md:text-[44px] font-bold text-[var(--charcoal)] leading-[1.15] mb-[16px]">
                Baby Steps to Green Revolution
              </h2>

              <p className="text-[18px] md:text-[20px] font-medium text-[var(--primary-green)] italic mb-[20px] leading-[1.4]">
                The Foundational Philosophy Behind Our Movement
              </p>

              <p className="text-[16px] text-[var(--muted)] leading-[1.7] mb-[20px]">
                Written by Seema Chowdhry Dhawan, this illustrated handbook provides 20 actionable, everyday micro-habits designed for students, educators, and households. Rather than overwhelming readers with global abstractions, the book focuses on direct actions: composting balcony greens, managing water waste, segregating dry and wet refuse, and preserving road verge soil.
              </p>

              <p className="text-[16px] text-[var(--muted)] leading-[1.7] mb-[32px]">
                Featured at the Likhega India Conclave and honored by Asia & World Records, the book is actively used in school environmental workshops and NSS awareness programs across Haryana and Delhi NCR.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[16px] w-full sm:w-auto">
                <Link
                  href="/book"
                  className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[44px]"
                >
                  <span>Explore the Book</span>
                  <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
                    <BookOpen className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
                    <BookOpen className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
                  </span>
                </Link>

                <a
                  href="https://www.amazon.in/Steps-Green-Revolution-Chowdhry-Dhawan/dp/8169906954"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-[8px] justify-center bg-transparent border border-[var(--charcoal)] text-[var(--charcoal)] font-semibold px-[28px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-white transition-all duration-300 text-[16px] min-h-[44px]"
                >
                  <span>Buy on Amazon</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[var(--charcoal)] py-[64px] px-[32px]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-[32px] font-bold text-[var(--paper)] tracking-tight mb-[24px] leading-[1.2]">
            Join Our Movement
          </h2>
          <p className="text-[16px] text-[var(--paper)] leading-[1.65] mb-[32px] max-w-2xl mx-auto">
            We are always looking for volunteers, donors, school partners, and corporate allies to expand sustainable roadsides across India.
          </p>
          <Link href="/get-involved" className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[44px]">
            Join Us
            <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
              <Handshake className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
              <Handshake className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
