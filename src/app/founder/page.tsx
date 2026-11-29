import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart , Handshake} from "lucide-react";

export const metadata = {
  title: "Founder Seema Chowdhry Dhawan | The Roadsides",
  description: "Meet Seema Chowdhry Dhawan, founder of The Roadsides, sustainability strategist, and world record author of 'Baby Steps to Green Revolution'.",
};

export default function FounderPage() {
  return (
    <div className="flex flex-col pt-24 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Seema Chowdhry Dhawan",
            "jobTitle": "Founder",
            "worksFor": {
              "@type": "NGO",
              "name": "The Roadsides"
            },
            "alumniOf": ["IIM Calcutta", "Wharton Online"],
            "knowsAbout": ["ESG Strategy", "Sustainability", "Environmental Stewardship"],
            "award": "Likhega India World Record Author for Baby Steps to Green Revolution"
          })
        }}
      />
      {/* Page Header */}
      <section className="bg-[var(--paper)] border-b border-[var(--line)] py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <span className="w-3 h-3 rounded-[3px] group bg-[var(--primary-green)]" />
            <span className="text-[var(--charcoal)] font-semibold text-[14px]">Our Founder</span>
          </div>
          <h1 className="text-[48px] font-bold tracking-[-0.01em] leading-[1.15] text-[var(--charcoal)] mb-[24px]">
            Seema Chowdhry Dhawan
          </h1>
          <p className="text-[24px] font-medium leading-[1.45] text-[var(--primary-green)] italic max-w-3xl">
            &quot;It started by noticing what everyone else walks past. The immediate roadsides we navigate daily hold the key to urban ecological transformation.&quot;
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[64px]">
            {/* Left Column: Image */}
            <div className="lg:col-span-5">
              <div className="sticky top-[120px]">
                <div className="bg-[var(--paper)] border border-[var(--line)] rounded-[3px] p-[16px]">
                  <div className="aspect-[3/4] relative rounded-[3px] overflow-hidden">
                    <Image 
                      src="/founder.jpg" 
                      alt="Seema Chowdhry Dhawan" 
                      fill 
                      className="object-cover" 
                      unoptimized 
                    />
                  </div>
                  <div className="mt-[24px] text-center">
                    <h3 className="text-[20px] font-bold text-[var(--charcoal)] mb-[4px]">Seema Chowdhry Dhawan</h3>
                    <p className="text-[var(--muted)] text-[14px] font-semibold tracking-wide uppercase">Founder & Visionary</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Bio */}
            <div className="lg:col-span-7 flex flex-col gap-[32px] text-[16px] leading-[1.65] text-[var(--charcoal)]">
              <div>
                <h2 className="text-[32px] font-bold text-[var(--charcoal)] leading-[1.2] mb-[24px]">The Journey to The Roadsides</h2>
                <p className="mb-[24px]">
                  An alumnus of IIM Calcutta and Wharton Online with a deep background in ESG strategy, Seema founded The Roadsides to translate corporate sustainability principles into hyperlocal, citizen-led action.
                </p>
                <p className="mb-[24px]">
                  While working extensively in corporate strategy, she realized a critical gap in environmental action: large-scale initiatives often overlook the immediate environments people interact with every single day. The roadsidesoften neglected, barren, or treated as waste-dumping groundspresented an untethered opportunity for micro-ecological restoration.
                </p>
              </div>

              <div className="bg-[var(--charcoal)] rounded-[3px] p-[32px] my-[16px]">
                <h3 className="text-[24px] font-bold text-[var(--paper)] mb-[16px]">Baby Steps to Green Revolution</h3>
                <p className="mb-[24px] text-[var(--line)]">
                  Seema is also the author of <span className="italic font-medium text-[var(--paper)]">Baby Steps to Green Revolution</span>, a foundational text that outlines her philosophy of environmental stewardship. The book argues that small, correct daily actionsdone consistently and multiplied across a populationcreate real, systemic change.
                </p>
                <Link href="/book" className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[28px] py-[13px] rounded-[3px] hover:bg-[var(--paper)] hover:text-[var(--charcoal)] transition-all duration-300 text-[15px] min-h-[44px]">
                  Explore the Book
                  <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
                    <ArrowRight className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
                    <ArrowRight className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
                  </span>
                </Link>
              </div>

              <div>
                <h2 className="text-[32px] font-bold text-[var(--charcoal)] leading-[1.2] mb-[24px]">Vision for the Future</h2>
                <p className="mb-[24px]">
                  Under her leadership, The Roadsides has mobilized thousands of citizens, students, and corporate volunteers across Faridabad. Her approach moves beyond just planting saplingsit establishes a system of continued nurturing and circular economy practices.
                </p>
                <p>
                  By creating a model that pairs environmental restoration with community ownership, Seema aims to prove that India&apos;s urban future can be transformed one roadside at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[var(--charcoal)] py-[64px] px-[32px]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-[32px] font-bold text-[var(--paper)] tracking-tight mb-[24px] leading-[1.2]">
            Join Seema&apos;s Mission
          </h2>
          <p className="text-[16px] text-[var(--paper)] leading-[1.65] mb-[32px] max-w-2xl mx-auto">
            The Roadsides is built on the power of community. Whether you want to volunteer for our next drive, or partner with us for a corporate initiative, your contribution matters.
          </p>
          <Link href="/get-involved" className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[44px]">Join Us Today<span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
    <Handshake className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
    <Handshake className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
  </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
