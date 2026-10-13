import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Today's Choices Shape Tomorrow's Climate | The Roadsides",
  description: "Why protecting mature roadside trees and unpaved soil buffers Indian cities against extreme heatwaves and urban flooding.",
};

export default function BlogPost() {
  return (
    <div className="flex flex-col pt-24 min-h-screen bg-[var(--paper)]">
      {/* Back button */}
      <div className="container mx-auto max-w-4xl px-[32px] pt-[32px]">
        <Link href="/insights" className="inline-flex items-center gap-[8px] text-[var(--charcoal)]/70 hover:text-[var(--primary-green)] transition-colors font-semibold text-[14px]">
          <ArrowLeft size={16} /> Back to Insights
        </Link>
      </div>

      {/* Header */}
      <header className="container mx-auto max-w-4xl px-[32px] py-[32px]">
        <h1 className="text-[40px] md:text-[56px] font-bold tracking-tight leading-[1.1] text-[var(--charcoal)] mb-[16px]">
          Today&apos;s Choices Shape Tomorrow&apos;s Climate: Why Shaded Roadsides Matter
        </h1>
        <p className="text-[16px] text-[var(--muted)] font-medium">By The Roadsides Foundation</p>
      </header>

      {/* Hero Banner */}
      <div className="w-full mb-[48px]">
        <div className="container mx-auto max-w-4xl px-[32px]">
          <div className="relative w-full aspect-[2/1] md:aspect-[21/9] rounded-[3px] overflow-hidden border border-[var(--line)]">
            <Image
              src="/blog/todays-choices-climate-banner.jpg"
              alt="Today's choices shape tomorrow's climate - The Roadsides"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="container mx-auto max-w-4xl px-[32px] text-[18px] leading-[1.8] text-[var(--charcoal)] mb-[64px]">
        <p className="mb-[24px]">
          A few years ago, climate change felt like an abstract conversation for many of us. It was discussed in terms of melting polar caps, international summits, and target years decades into the future. Today, that abstraction has vanished. Across Delhi NCR and urban India, we talk about blistering summer heatwaves, acute water shortages, and erratic monsoon rainfall simply because we can feel their direct consequences in our daily commute and living rooms.
        </p>

        <p className="mb-[24px]">
          Yet amidst these intensifying urban temperatures, there is a fundamental contradiction we often walk right past without noticing.
        </p>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          The Quiet Loss of Urban Canopy
        </h2>

        <p className="mb-[24px]">
          The very cities struggling most under extreme heat are simultaneously stripping away their own natural thermal defense: mature canopy trees, porous green verges, and continuous shaded roadsides. Every season, roadside green belts are cleared or concretized for minor street widenings, utility trenches, or temporary convenience.
        </p>

        <p className="mb-[24px]">
          When living soil and grass are replaced with unbroken asphalt and interlocking paver tiles, the urban heat island effect worsens rapidly. Exposed road surfaces absorb solar radiation throughout the day and re-radiate that trapped heat well into the night, turning whole neighborhoods into baking ovens.
        </p>

        <div className="border-l-4 border-[var(--primary-green)] pl-[24px] my-[32px] py-[8px] bg-[var(--paper)]">
          <p className="text-[22px] font-semibold leading-[1.45] text-[var(--charcoal)] italic">
            &quot;Trees cannot solve climate change on their own. But they cool our cities, support the water cycle, and make neighbourhoods liveable.&quot;
          </p>
        </div>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          Living Infrastructure, Not Merely Decoration
        </h2>

        <p className="mb-[24px]">
          A mature tree canopy acts as a living thermal shield. It intercepts harsh sunlight, cools the ambient air through natural transpiration, and prevents blacktop pavements from reaching dangerous surface temperatures. Beneath our feet, unpaved roadside soil acts as a vital sponge, allowing monsoon runoff to percolate into aquifers rather than flooding streets.
        </p>

        <p className="mb-[24px]">
          And once mature shade trees are lost, replacing their protective value takes decades. A sapling planted today is a hopeful promise for the future, but it cannot immediately replace the deep shade, carbon capture, or cooling envelope of a thirty-year-old neem, peepal, or jamun tree.
        </p>

        <p className="mb-[24px]">
          Environmental breakdown in our cities rarely begins with a single catastrophic decision. More often, it happens through small, unnoticed compromises: a tree removed here, a roadside verge paved over there, until heat and dust become accepted as unavoidable facts of urban life.
        </p>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          Small Steps, Real Resilience
        </h2>

        <p className="mb-[24px]">
          We cannot control global atmospheric shifts from our doorsteps. But we can take responsibility for the immediate physical spaces we navigate every day. Protecting an existing tree from being choked with cement, restoring an unpaved roadside, and nurturing green verges across our sectors may seem like small steps.
        </p>

        <p className="mb-[24px]">
          At The Roadsides, our on-ground work in Faridabad and the wider NCR is built on this exact premise. When citizens, schools, and local authorities come together to restore neglected roadsides, we create micro-ecosystems that lower neighborhood temperatures and restore dignity to public spaces.
        </p>

        <p className="mb-[32px] font-medium text-[var(--primary-green)] text-[20px] leading-[1.5]">
          They are steps worth taking. Because the climate we live in tomorrow is determined by the choices we make along our roadsides today.
        </p>

        <div className="flex flex-col sm:flex-row gap-[16px] pt-[16px]">
          <Link
            href="/get-involved"
            className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[44px]"
          >
            Join The Movement
            <ArrowRight size={18} />
          </Link>
          <a
            href="https://www.linkedin.com/company/the-roadsides/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[8px] justify-center bg-[#0a66c2] text-white font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[#004182] transition-all duration-300 text-[16px] min-h-[44px]"
          >
            Follow on LinkedIn
          </a>
        </div>
      </article>
    </div>
  );
}
