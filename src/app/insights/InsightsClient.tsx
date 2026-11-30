"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, MapPin, X, ChevronLeft, ChevronRight, LayoutGrid, Columns, Sparkles } from "lucide-react";

export interface PostItem {
  tag: string;
  title: string;
  desc: string;
  img: string;
  link: string;
}

export interface InitiativeItem {
  title: string;
  tag: string;
  desc: string;
  img: string;
}

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function InsightsClient({
  posts,
  initiatives,
  initialTab = "insights"
}: {
  posts: PostItem[];
  initiatives: InitiativeItem[];
  initialTab?: "insights" | "journey" | "split";
}) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  
  const [activeTab, setActiveTab] = useState<"insights" | "journey" | "split">(
    tabParam === "journey" ? "journey" : tabParam === "split" ? "split" : initialTab
  );

  const [selectedInitiativeIndex, setSelectedInitiativeIndex] = useState<number | null>(null);

  // Lightbox keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedInitiativeIndex === null) return;
      if (e.key === "Escape") setSelectedInitiativeIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedInitiativeIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : initiatives.length - 1));
      }
      if (e.key === "ArrowRight") {
        setSelectedInitiativeIndex((prev) => (prev !== null && prev < initiatives.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedInitiativeIndex, initiatives.length]);

  return (
    <div className="flex flex-col pt-24 min-h-screen bg-[var(--paper)]">
      {/* Page Header */}
      <section className="bg-[var(--paper)] border-b border-[var(--line)] py-[56px] md:py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <span className="w-3 h-3 rounded-[3px] bg-[var(--primary-green)]" />
            <span className="text-[var(--charcoal)] font-semibold text-[14px]">
              {activeTab === "journey" ? "The Journey & Endeavours" : "Insights & Stories"}
            </span>
          </div>

          <h1 className="text-[40px] md:text-[56px] font-bold tracking-[-0.01em] leading-[1.12] text-[var(--charcoal)] mb-[20px]">
            {activeTab === "journey" ? "Collaborations and Endeavours" : "Insights, Stories & The Journey"}
          </h1>

          <p className="text-[20px] md:text-[24px] font-medium leading-[1.4] text-[var(--primary-green)] italic max-w-3xl mb-[36px]">
            {activeTab === "journey"
              ? "&quot;From learning from our brightest young trailblazers to sharing the spotlight with established voices in the field, the future does look promising.&quot;"
              : "&quot;Excerpts from our on-ground drives, reflections on urban ecology, and milestones from our growing movement.&quot;"}
          </p>

          {/* Interactive Toggle Switcher */}
          <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
            <button
              onClick={() => setActiveTab("insights")}
              className={`inline-flex items-center gap-[8px] px-[24px] py-[12px] rounded-[3px] font-semibold text-[15px] transition-all duration-300 ${
                activeTab === "insights"
                  ? "bg-[var(--primary-green)] text-[var(--charcoal)] shadow-sm"
                  : "bg-white/80 border border-[var(--line)] text-[var(--charcoal)] hover:border-[var(--charcoal)]"
              }`}
            >
              <BookOpen size={16} />
              <span>Insights & Blogs</span>
              <span className={`text-[12px] px-[6px] py-[1px] rounded-[2px] ${
                activeTab === "insights" ? "bg-[var(--charcoal)] text-[var(--primary-green)]" : "bg-[var(--line)] text-[var(--charcoal)]"
              }`}>
                {posts.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("journey")}
              className={`inline-flex items-center gap-[8px] px-[24px] py-[12px] rounded-[3px] font-semibold text-[15px] transition-all duration-300 ${
                activeTab === "journey"
                  ? "bg-[var(--primary-green)] text-[var(--charcoal)] shadow-sm"
                  : "bg-white/80 border border-[var(--line)] text-[var(--charcoal)] hover:border-[var(--charcoal)]"
              }`}
            >
              <MapPin size={16} />
              <span>The Journey & Endeavours</span>
              <span className={`text-[12px] px-[6px] py-[1px] rounded-[2px] ${
                activeTab === "journey" ? "bg-[var(--charcoal)] text-[var(--primary-green)]" : "bg-[var(--line)] text-[var(--charcoal)]"
              }`}>
                {initiatives.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("split")}
              className={`hidden lg:inline-flex items-center gap-[8px] px-[20px] py-[12px] rounded-[3px] font-semibold text-[15px] transition-all duration-300 ${
                activeTab === "split"
                  ? "bg-[var(--charcoal)] text-[var(--paper)] shadow-sm"
                  : "bg-white/80 border border-[var(--line)] text-[var(--charcoal)] hover:border-[var(--charcoal)]"
              }`}
            >
              <Columns size={16} />
              <span>Two-Column View</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          
          {/* VIEW 1: INSIGHTS ONLY */}
          {activeTab === "insights" && (
            <div>
              <div className="flex items-center justify-between mb-[36px]">
                <h2 className="text-[28px] font-bold text-[var(--charcoal)]">
                  Latest Articles & Perspectives
                </h2>
                <span className="text-[14px] text-[var(--muted)] font-medium">
                  Showing {posts.length} articles
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
                {posts.map((post, i) => (
                  <Link href={post.link} key={i} className="group block">
                    <article className="h-full flex flex-col bg-white border border-[var(--line)] rounded-[3px] overflow-hidden p-[16px] hover:border-[var(--charcoal)] transition-colors duration-300">
                      <div className="aspect-[16/10] bg-[var(--paper)] rounded-[2px] mb-[20px] overflow-hidden relative">
                        <Image
                          src={post.img}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          unoptimized
                        />
                      </div>
                      <div className="flex flex-col flex-grow px-[8px] pb-[8px]">
                        <span className="text-[var(--brick)] text-[12px] font-semibold uppercase tracking-[0.01em] mb-[10px]">
                          {post.tag}
                        </span>
                        <h3 className="text-[22px] font-bold mb-[12px] leading-[1.3] group-hover:text-[var(--brick)] transition-colors text-[var(--charcoal)]">
                          {post.title}
                        </h3>
                        <p className="text-[var(--muted)] mb-[20px] flex-grow leading-[1.65] text-[15px]">
                          {post.desc}
                        </p>
                        <span className="inline-flex items-center gap-[6px] text-[14px] font-bold text-[var(--charcoal)] group-hover:text-[var(--primary-green)] transition-colors mt-auto">
                          <span>Read full article</span>
                          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 2: JOURNEY ONLY */}
          {activeTab === "journey" && (
            <div>
              <div className="flex items-center justify-between mb-[36px]">
                <div>
                  <h2 className="text-[28px] font-bold text-[var(--charcoal)] mb-[4px]">
                    On-Ground Collaborations & Milestones
                  </h2>
                  <p className="text-[15px] text-[var(--muted)]">
                    Click any milestone to view full photos and details in the lightbox gallery.
                  </p>
                </div>
                <span className="text-[14px] text-[var(--muted)] font-medium">
                  Showing {initiatives.length} milestones
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
                {initiatives.map((item, i) => (
                  <article
                    key={i}
                    onClick={() => setSelectedInitiativeIndex(i)}
                    className="bg-white rounded-[3px] p-[16px] flex flex-col border border-[var(--line)] hover:border-[var(--charcoal)] transition-all duration-300 cursor-pointer group"
                  >
                    <div className="aspect-[4/3] bg-[var(--paper)] rounded-[2px] flex items-center justify-center overflow-hidden relative mb-[24px]">
                      <Image
                        src={`/gallery/${item.img}`}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                      />
                    </div>
                    <div className="px-[16px] pb-[16px] flex flex-col flex-grow">
                      <span className="text-[var(--brick)] text-[12px] font-semibold uppercase tracking-[0.01em] mb-[10px]">
                        {item.tag}
                      </span>
                      <h3 className="text-[22px] font-bold mb-[12px] leading-[1.3] text-[var(--charcoal)] group-hover:text-[var(--brick)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[var(--muted)] mb-[24px] flex-grow leading-[1.65] text-[15px] font-normal">
                        {item.desc}
                      </p>
                      <span className="inline-flex items-center gap-[6px] text-[14px] font-bold text-[var(--charcoal)] group-hover:text-[var(--primary-green)] transition-colors mt-auto">
                        <span>Open in Slideshow</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 3: TWO-COLUMN SPLIT VIEW */}
          {activeTab === "split" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px]">
              
              {/* Left Column: Insights */}
              <div className="lg:col-span-6 flex flex-col gap-[32px]">
                <div className="border-b border-[var(--line)] pb-[16px] flex items-center justify-between">
                  <div className="flex items-center gap-[8px]">
                    <BookOpen size={20} className="text-[var(--primary-green)]" />
                    <h2 className="text-[26px] font-bold text-[var(--charcoal)]">
                      Insights & Articles
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("insights")}
                    className="text-[13px] font-semibold text-[var(--brick)] hover:underline"
                  >
                    View All ({posts.length})
                  </button>
                </div>

                <div className="flex flex-col gap-[28px]">
                  {posts.map((post, i) => (
                    <Link href={post.link} key={i} className="group block">
                      <article className="bg-white border border-[var(--line)] rounded-[3px] p-[16px] flex flex-col sm:flex-row gap-[20px] hover:border-[var(--charcoal)] transition-colors">
                        <div className="sm:w-[160px] aspect-[16/10] sm:aspect-square bg-[var(--paper)] rounded-[2px] overflow-hidden relative shrink-0">
                          <Image
                            src={post.img}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            unoptimized
                          />
                        </div>
                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <span className="text-[var(--brick)] text-[11px] font-bold uppercase tracking-wider block mb-[6px]">
                              {post.tag}
                            </span>
                            <h3 className="text-[18px] font-bold text-[var(--charcoal)] group-hover:text-[var(--brick)] transition-colors mb-[8px] leading-[1.3]">
                              {post.title}
                            </h3>
                            <p className="text-[14px] text-[var(--muted)] leading-[1.6] line-clamp-2">
                              {post.desc}
                            </p>
                          </div>
                          <span className="text-[13px] font-bold text-[var(--primary-green)] mt-[10px] inline-flex items-center gap-[4px]">
                            <span>Read article</span>
                            <ArrowRight size={12} />
                          </span>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Column: The Journey */}
              <div className="lg:col-span-6 flex flex-col gap-[32px]">
                <div className="border-b border-[var(--line)] pb-[16px] flex items-center justify-between">
                  <div className="flex items-center gap-[8px]">
                    <MapPin size={20} className="text-[var(--primary-green)]" />
                    <h2 className="text-[26px] font-bold text-[var(--charcoal)]">
                      The Journey
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("journey")}
                    className="text-[13px] font-semibold text-[var(--brick)] hover:underline"
                  >
                    View All ({initiatives.length})
                  </button>
                </div>

                <div className="flex flex-col gap-[28px]">
                  {initiatives.slice(0, 4).map((item, i) => (
                    <article
                      key={i}
                      onClick={() => setSelectedInitiativeIndex(i)}
                      className="bg-white border border-[var(--line)] rounded-[3px] p-[16px] flex flex-col sm:flex-row gap-[20px] hover:border-[var(--charcoal)] transition-colors cursor-pointer group"
                    >
                      <div className="sm:w-[160px] aspect-[16/10] sm:aspect-square bg-[var(--paper)] rounded-[2px] overflow-hidden relative shrink-0">
                        <Image
                          src={`/gallery/${item.img}`}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          unoptimized
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          <span className="text-[var(--brick)] text-[11px] font-bold uppercase tracking-wider block mb-[6px]">
                            {item.tag}
                          </span>
                          <h3 className="text-[18px] font-bold text-[var(--charcoal)] group-hover:text-[var(--brick)] transition-colors mb-[8px] leading-[1.3]">
                            {item.title}
                          </h3>
                          <p className="text-[14px] text-[var(--muted)] leading-[1.6] line-clamp-2">
                            {item.desc}
                          </p>
                        </div>
                        <span className="text-[13px] font-bold text-[var(--charcoal)] group-hover:text-[var(--primary-green)] mt-[10px] inline-flex items-center gap-[4px]">
                          <span>Open slideshow</span>
                          <ArrowRight size={12} />
                        </span>
                      </div>
                    </article>
                  ))}
                  
                  <button
                    onClick={() => setActiveTab("journey")}
                    className="w-full py-[14px] border border-[var(--line)] rounded-[3px] text-[14px] font-semibold text-[var(--charcoal)] hover:bg-[var(--charcoal)] hover:text-white transition-colors text-center"
                  >
                    Explore all {initiatives.length} Journey milestones
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* Lightbox Slideshow for Initiatives */}
      {selectedInitiativeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm px-[16px]">
          <button
            onClick={() => setSelectedInitiativeIndex(null)}
            className="absolute top-[24px] right-[24px] text-white/50 hover:text-white transition-colors z-50 p-2"
            aria-label="Close Slideshow"
          >
            <X size={32} strokeWidth={1.5} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedInitiativeIndex(
                selectedInitiativeIndex > 0 ? selectedInitiativeIndex - 1 : initiatives.length - 1
              );
            }}
            className="absolute left-[16px] md:left-[32px] text-white/50 hover:text-white transition-colors z-50 p-2"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedInitiativeIndex(
                selectedInitiativeIndex < initiatives.length - 1 ? selectedInitiativeIndex + 1 : 0
              );
            }}
            className="absolute right-[16px] md:right-[32px] text-white/50 hover:text-white transition-colors z-50 p-2"
            aria-label="Next Slide"
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>

          <div
            className="relative w-full max-w-5xl aspect-video md:aspect-[16/9] flex flex-col md:flex-row bg-[var(--charcoal)] rounded-[3px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full md:w-2/3 h-64 md:h-full bg-black">
              <Image
                src={`/gallery/${initiatives[selectedInitiativeIndex].img}`}
                alt={initiatives[selectedInitiativeIndex].title}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <div className="w-full md:w-1/3 p-[32px] flex flex-col justify-center bg-[var(--paper)] overflow-y-auto">
              <span className="text-[var(--brick)] text-[12px] font-semibold uppercase tracking-[0.01em] mb-[12px]">
                {initiatives[selectedInitiativeIndex].tag}
              </span>
              <h3 className="text-[24px] font-bold mb-[16px] leading-[1.3] text-[var(--charcoal)]">
                {initiatives[selectedInitiativeIndex].title}
              </h3>
              <p className="text-[var(--muted)] leading-[1.65] text-[15px] font-normal mb-[20px]">
                {initiatives[selectedInitiativeIndex].desc}
              </p>
              <div className="text-[12px] font-semibold text-[var(--charcoal)]/50">
                Milestone {selectedInitiativeIndex + 1} of {initiatives.length}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LinkedIn Community Banner */}
      <section className="px-[32px] pb-[64px]">
        <div className="container mx-auto max-w-7xl">
          <div className="bg-[var(--charcoal)] rounded-[3px] p-[48px] flex flex-col md:flex-row items-center justify-between gap-[32px]">
            <div className="max-w-2xl text-left">
              <h2 className="text-[32px] font-bold text-[var(--paper)] tracking-tight mb-[12px] leading-[1.2]">
                Stay connected with our story.
              </h2>
              <p className="text-[16px] text-[var(--line)] leading-[1.65]">
                Join us over on LinkedIn to know the stories firsthand, understand what we are doing, and stay connected with our community&apos;s growth.
              </p>
            </div>
            <Link
              href="https://www.linkedin.com/company/the-roadsides/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[32px] py-[13px] rounded-[3px] hover:bg-[var(--paper)] hover:text-[var(--charcoal)] transition-all duration-300 text-[16px] min-h-[44px] shrink-0"
            >
              Follow on LinkedIn
              <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
                <LinkedinIcon className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" />
                <LinkedinIcon className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
