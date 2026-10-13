import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Play, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Ekla Chalo Re: The Roadside Journey | The Roadsides",
  description: "Reflections on Gandhi Jayanti, beginning without a crowd, and taking the first step on India's roadsides.",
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
          Ekla Chalo Re: The Roadside Journey and the Power of Walking Alone
        </h1>
        <p className="text-[16px] text-[var(--muted)] font-medium">By Seema Chowdhry Dhawan</p>
      </header>

      {/* Hero Banner */}
      <div className="w-full mb-[48px]">
        <div className="container mx-auto max-w-4xl px-[32px]">
          <div className="relative w-full aspect-[2/1] md:aspect-[21/9] rounded-[3px] overflow-hidden border border-[var(--line)]">
            <Image
              src="/blog/ekla-chalo-re-banner.jpg"
              alt="Ekla Chalo Re - The Roadside Journey"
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
          There is something deeply grounding about starting alone.
        </p>

        <p className="mb-[24px]">
          More than a century ago, Rabindranath Tagore penned the timeless lines: <em>“Jodi tor daak shune keu na ashe tobe ekla chalo re”</em> (If no one responds to your call, walk alone). Those words became an enduring wellspring of quiet strength for Mahatma Gandhi. When he set out on his journeys across India, there was neither an assurance of victory nor an initial procession behind him. He simply began walking. Only when someone demonstrated the courage to take the first solitary stride did millions eventually rise to walk beside him.
        </p>

        <p className="mb-[24px]">
          Every Gandhi Jayanti, that truth returns with renewed force. When The Roadsides began, there was no massive organization, no boardroom resolution, and no prepared volunteer battalion. There was only a persistent conviction that the verge right outside our front door did not have to remain a wasteland.
        </p>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          The Myth of Waiting for the Crowd
        </h2>

        <p className="mb-[24px]">
          Civic neglect across India persists largely because of a widespread collective reflex: we wait. We wait for a committee to convene. We wait for a municipal tender to be drafted. We wait for someone else to notice the rubble, the plastic packets accumulating beneath the hedge, or the bare median that could sustain green life.
        </p>

        <p className="mb-[24px]">
          When everyone waits for a crowd to form before doing the right thing, nothing moves. The roadside remains broken, the dirt turns to toxic dust, and generations walk past the same neglect without asking a question.
        </p>

        <div className="border-l-4 border-[var(--primary-green)] pl-[24px] my-[32px] py-[8px] bg-[var(--paper)]">
          <p className="text-[22px] font-semibold leading-[1.45] text-[var(--charcoal)] italic">
            &quot;A small body of determined spirits fired by an unquenchable faith in their mission can alter the course of history.&quot;
          </p>
          <span className="block text-[14px] font-bold text-[var(--muted)] mt-[8px] not-italic uppercase tracking-wide">
            Mahatma Gandhi
          </span>
        </div>

        <p className="mb-[24px]">
          That is the exact spirit on which The Roadsides was founded. We did not wait for a perfect blueprint. We stepped onto the road, bent down, and picked up the first load of trash. We removed jagged construction debris, cleared wild overgrowth, and loosened compacted soil. We planted saplings, not for a photo opportunity, but with a promise to return every single week to water, protect, and nurture them.
        </p>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          How Action Creates Its Own Momentum
        </h2>

        <p className="mb-[24px]">
          What happens when you begin alone is remarkable. At first, passersby look with curiosity. Some wonder why someone in clean clothes is clearing roadside sludge. Others assume it is official work.
        </p>

        <p className="mb-[24px]">
          But consistency breaks through cynicism. When local residents see you returning week after week to the same street, something shifts. A shopkeeper brings out water. A neighbor steps out with a shovel. Schoolchildren stop to ask how a seedling should be planted. Slowly, one person&apos;s solitary habit ripples into a neighborhood initiative.
        </p>

        <p className="mb-[24px]">
          Today, what began as one person noticing what everyone walked past has grown into on-ground drives across Faridabad and Gurugram, textile waste recovery partnerships with colleges, and recognition from environmental institutions nationwide. Yet every single project still relies on the exact same premise: someone, somewhere, must decide not to walk away.
        </p>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          The Roadsides Anthem
        </h2>

        <p className="mb-[24px]">
          Movement needs music, and conviction needs a voice. To celebrate every volunteer, student, and citizen who has ever picked up a broom or planted a sapling when nobody was watching, we created <strong>The Roadsides Anthem</strong>.
        </p>

        <div className="bg-[var(--charcoal)] text-[var(--paper)] rounded-[3px] p-[32px] my-[32px] border border-[var(--line)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[24px]">
            <div>
              <span className="text-[var(--primary-green)] text-[12px] font-bold uppercase tracking-wider block mb-[8px]">
                Official Anthem
              </span>
              <h3 className="text-[24px] font-bold mb-[8px] leading-[1.2]">
                Listen to The Roadsides Anthem
              </h3>
              <p className="text-[15px] text-[var(--line)]/80 leading-[1.5] max-w-lg">
                An ode to the spirit of taking the first step, cleaning our roadsides, and transforming India&apos;s public spaces one stretch at a time.
              </p>
            </div>
            <a
              href="https://youtu.be/X-g7uRHDgv0?si=arjVPwUHYvCUjLk3"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-[10px] bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[28px] py-[14px] rounded-[3px] hover:bg-[var(--paper)] hover:text-[var(--charcoal)] transition-all duration-300 text-[15px] shrink-0"
            >
              <Play size={18} className="fill-current" />
              Watch on YouTube
            </a>
          </div>
        </div>

        <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.3] mt-[48px] mb-[16px]">
          Your Turn to Take the First Step
        </h2>

        <p className="mb-[24px]">
          This Gandhi Jayanti, the call is straightforward. Don&apos;t wait for a sanitation drive to be announced in your sector. Look at the stretch of pavement outside your gate. Clean a corner. Protect a verge. Plant a tree and stay with it until it stands on its own.
        </p>

        <p className="mb-[32px] font-medium text-[var(--primary-green)] text-[20px] leading-[1.5]">
          Change does not begin with an army. It begins with one person deciding to walk.
        </p>

        <div className="flex flex-col sm:flex-row gap-[16px] pt-[16px]">
          <Link
            href="/get-involved"
            className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[44px]"
          >
            Join The Journey
            <ArrowRight size={18} />
          </Link>
          <a
            href="https://www.linkedin.com/company/the-roadsides/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[8px] justify-center bg-[#0a66c2] text-white font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[#004182] transition-all duration-300 text-[16px] min-h-[44px]"
          >
            Connect on LinkedIn
          </a>
        </div>
      </article>
    </div>
  );
}
