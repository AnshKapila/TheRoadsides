"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  ExternalLink, 
  BookOpen, 
  CheckCircle2, 
  ChevronDown, 
  Heart, 
  Users, 
  GraduationCap, 
  Building2, 
  Sparkles, 
  Award, 
  Send, 
  AlertCircle,
  Leaf,
  Droplets,
  Recycle,
  Sun
} from "lucide-react";

export default function BookClient() {
  // Bulk order form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    orderType: "School / Educational Institution",
    quantity: "50 - 100 copies",
    message: "",
    website: ""
  });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

  // FAQ open/close state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Selected Chapter Modal
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);

  // Educational Value 3 Pointers Active State
  const [activeOutcomeIndex, setActiveOutcomeIndex] = useState(0);

  const chapters = [
    {
      number: "Chapter 4",
      title: "The Proud 3 Dustbins Owner",
      tag: "Waste Segregation",
      icon: Recycle,
      excerpt: "Most homes have one dustbin where everything gets jumbled together: wet kitchen scraps, dry plastic, and batteries. Mixed together even once, all of it becomes garbage that ends up in an overflowing landfill. But separated correctly, almost everything you discard has real value.",
      takeaway: "Green bin for kitchen compost, blue bin for clean recyclables, and red/yellow for hazardous safety. Segregation at the source turns waste into wealth."
    },
    {
      number: "Chapter 7",
      title: "The Plucked Flower Principle",
      tag: "Biodiversity & Empathy",
      icon: Leaf,
      excerpt: "When children walk past a flowering verge, the first instinct is often to pluck the bloom. But that flower is not an ornament; it is food for honeybees, a shelter for butterflies, and the seed bank for next year's roadside green. Leaving it intact honors the ecosystem.",
      takeaway: "Nature in public spaces belongs to every living creature. True appreciation means letting wild things live and thrive where they grow."
    },
    {
      number: "Chapter 11",
      title: "The RO Water Second Life",
      tag: "Water Conservation",
      icon: Droplets,
      excerpt: "For every single glass of purified drinking water, home reverse osmosis filters discard three glasses of reject water straight into the drain. In water-stressed urban sectors, that is clean water wasted. Setting up a collection bucket gives that water a second life.",
      takeaway: "Capture RO reject water for floor mopping, utensil pre-rinsing, and balcony gardens. Every bucket saved keeps our groundwater table alive."
    },
    {
      number: "Chapter 14",
      title: "The Kitchen Garden Ecosystem",
      tag: "Soil & Growing",
      icon: Sun,
      excerpt: "You do not need a farmhouse to understand agriculture. A discarded coconut husk, a handful of fenugreek (methi) or coriander seeds from the spice box, and a splash of morning sunlight can turn any windowsill into a living laboratory of photosynthesis and soil vitality.",
      takeaway: "Children learn to respect food when they watch a seed sprout and grow with their own hands. Soil is living biology, not dirt."
    },
    {
      number: "Chapter 17",
      title: "Walking the Roadside",
      tag: "Civic Habit",
      icon: Users,
      excerpt: "The footpath is where a city actually breathes. When we walk our neighborhoods, we notice the drains, the tree basins choked by cement, and the litter left behind. Caring for the roadside means refusing to drop wrappers and acknowledging the dignity of our sanitation workers.",
      takeaway: "Active citizenship begins on foot. The curb right outside your doorstep is an extension of your own living room."
    },
    {
      number: "Chapter 20",
      title: "Switch Off, Unplug, Reset",
      tag: "Energy Mindfulness",
      icon: Sparkles,
      excerpt: "Appliances left on standby continue to sip phantom power silently all night. By building a bedtime ritual of unplugging chargers and opening curtains during daytime hours, families reconnect with the natural cycles of light and energy conservation.",
      takeaway: "Energy efficiency is not about deprivation; it is about mindfulness and eliminating unthinking waste before it accumulates."
    }
  ];

  const educationalOutcomes = [
    {
      id: "01",
      number: "Pillar 01",
      title: "Practical Ecological Literacy",
      subtitle: "Living biological discovery over dry textbook memorization",
      desc: "Children learn the real life-cycle of organic waste, groundwater replenishment, and soil vitality through tangible experiments they can touch in their own kitchens, balconies, and school grounds. By planting seeds, tracking compost, and observing water cycles firsthand, ecological science becomes intuitive and exciting.",
      takeaway: "Hands-on discovery turns abstract climate science into lifelong, instinctive daily habits.",
      img: "/gallery/gallery_144.jpg",
      imgAlt: "Children actively engaging with soil and planting saplings",
      badge: "Hands-on Science",
      caption: "Balcony & School Soil Exploration",
      icon: GraduationCap
    },
    {
      id: "02",
      number: "Pillar 02",
      title: "Agency Over Eco-Anxiety",
      subtitle: "Replacing distant climate helplessness with concrete daily habits",
      desc: "Instead of feeling overwhelmed by alarming news of heatwaves and melting glaciers, children discover that saving water, segregating kitchen waste, or protecting a roadside tree gives them direct, positive control over their immediate environment. Each daily choice builds personal confidence and civic responsibility.",
      takeaway: "Action is the best antidote to anxiety: every child realizes their daily choices create visible, local impact.",
      img: "/gallery/mount_carmel.png",
      imgAlt: "Students presenting real environmental ideas at Mount Carmel School",
      badge: "Empowered Action",
      caption: "Classroom Innovation & Ideation",
      icon: Sparkles
    },
    {
      id: "03",
      number: "Pillar 03",
      title: "Civic Dignity & Collaborative Empathy",
      subtitle: "Respecting sanitation workers and inspiring whole families",
      desc: "The book teaches deep empathy and dignity of labor for municipal sanitation workers by showing how unsegregated garbage creates hazardous conditions. Each chapter acts as a collaborative mission where young readers guide parents, grandparents, and classmates in building cleaner, more compassionate neighborhoods.",
      takeaway: "Active citizenship begins on foot. The curb outside your doorstep is an extension of your own living room.",
      img: "/gallery/dav_institute_nss.jpg",
      imgAlt: "Youth awareness and civic training with the NSS team",
      badge: "Civic Leadership",
      caption: "Youth Leadership & NSS Drive",
      icon: Heart
    }
  ];

  const changemakerGroups = [
    {
      role: "Young Readers",
      tag: "Ages 6 to 14 Years",
      badge: "The Next Generation",
      desc: "Story-led adventures and memorable everyday challenges that transform environmental stewardship from a classroom lecture into an exciting personal mission.",
      action: "20 Hands-On Habits",
      img: "/gallery/gallery_144.jpg",
      icon: Users
    },
    {
      role: "Parents & Families",
      tag: "Mindful Households",
      badge: "Home Living",
      desc: "Wholesome, screen-free family rituals that turn kitchen waste segregation, water conservation, and balcony micro-gardening into shared daily practices.",
      action: "Shared Family Routines",
      img: "/gallery/sarhaul_4.jpg",
      icon: Heart
    },
    {
      role: "Schools & Educators",
      tag: "EVS & Eco-Clubs",
      badge: "Classroom Learning",
      desc: "A ready handbook for CBSE, ICSE, and IB educators to drive environmental project weeks, student waste audits, and campus micro-plantation drives.",
      action: "Curriculum Integration",
      img: "/gallery/mount_carmel.png",
      icon: GraduationCap
    },
    {
      role: "CSR & Community Allies",
      tag: "Institutional Scale",
      badge: "Corporate & Civic",
      desc: "A purpose-driven, tangible gift for corporate ESG programs, employee volunteer initiatives, and community library donations with real social impact.",
      action: "Bulk Partnerships",
      img: "/gallery/dav_institute_nss.jpg",
      icon: Building2
    }
  ];

  const faqs = [
    {
      question: "What age group is 'Baby Steps to Green Revolution' best suited for?",
      answer: "The book is written in an accessible, engaging, and story-driven style ideal for young readers aged 6 to 14 years. It is equally designed as a family handbook for parents and children to read together and implement the 20 actionable challenges in their daily home life."
    },
    {
      question: "What is the format, length, and publication detail?",
      answer: "The book is an 80-page paperback published by BlueRose Publishers (July 2026). It measures 5\" x 8\" and is printed on natural shade paper with illustrations throughout, making it lightweight and easy for students to carry and read."
    },
    {
      question: "How can schools and teachers use this in classrooms?",
      answer: "Teachers and Eco-Club coordinators use the book as supplementary reading for Environmental Studies (EVS), project work, and student green initiatives. Each chapter includes practical, observable tasks (like auditing home waste or calculating water reuse) that translate classroom theory into hands-on science."
    },
    {
      question: "Can we order customized or bulk batches for schools and CSR gifting?",
      answer: "Yes. We regularly supply schools, educational trusts, NGOs, and corporate CSR programs with bulk orders at institutional pricing. Special editions, customized bookplates, and author interactive sessions (online or in-person across Delhi NCR) can also be arranged."
    },
    {
      question: "Where can individual copies be purchased?",
      answer: "Individual paperback copies are readily available on Amazon India with fast delivery, as well as directly through the publisher's online store. Use the 'Buy on Amazon' link on this page for the direct verified listing."
    }
  ];

  const handleBulkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");
    setFormError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          formType: "Institutional Book Order Enquiry",
          page: "/book",
          website: formData.website,
          subject: `Institutional Book Order Enquiry: ${formData.organization} (${formData.quantity})`,
          message: `Institution / School: ${formData.organization}\nOrder Type: ${formData.orderType}\nEstimated Quantity: ${formData.quantity}\nContact Person: ${formData.name}\nEmail: ${formData.email}\n\nAdditional Details:\n${formData.message}`
        })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setFormStatus("success");
        setFormData({
          name: "",
          email: "",
          organization: "",
          orderType: "School / Educational Institution",
          quantity: "50 - 100 copies",
          message: "",
          website: ""
        });
      } else {
        setFormStatus("error");
        setFormError(data.error || "Unable to send enquiry. Please email us directly at team@theroadsides.co.in");
      }
    } catch {
      setFormStatus("error");
      setFormError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="flex flex-col pt-24 min-h-screen bg-[var(--paper)]">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-[var(--line)] py-[64px] lg:py-[88px] px-[32px] overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-[64px] items-center">
            
            {/* Left: Headline & Copy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-[8px] bg-[var(--charcoal)]/5 border border-[var(--line)] rounded-[3px] px-[12px] py-[6px] mb-[20px]">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--primary-green)]" />
                <span className="text-[var(--charcoal)] text-[13px] font-semibold tracking-wide uppercase">
                  Featured Book by Founder Seema Chowdhry Dhawan
                </span>
              </div>

              <h1 className="text-[44px] md:text-[60px] font-extrabold tracking-[-0.02em] leading-[1.1] text-[var(--charcoal)] mb-[20px]">
                Baby Steps to Green Revolution
              </h1>

              <p className="text-[20px] md:text-[24px] font-medium text-[var(--primary-green)] leading-[1.35] mb-[20px]">
                20 small, daily habits that turn children, parents, and schools into lifelong environmental stewards.
              </p>

              <p className="text-[16px] md:text-[17px] text-[var(--muted)] leading-[1.7] mb-[32px] max-w-2xl font-normal">
                Environmental protection does not begin in distant international summits. It begins in the kitchen, by the bathroom tap, and along the roadside outside our gate. Written by Wharton-trained ESG strategist and Founder of The Roadsides, this book replaces climate anxiety with 20 joyful, practical rituals every family can start today.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-[16px] w-full sm:w-auto mb-[32px]">
                <a
                  href="https://www.amazon.in/Steps-Green-Revolution-Chowdhry-Dhawan/dp/8169906954"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-[10px] bg-[var(--primary-green)] text-[var(--charcoal)] font-bold px-[32px] py-[15px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] shadow-sm"
                >
                  <span>Buy on Amazon</span>
                  <ExternalLink size={18} strokeWidth={2.5} />
                </a>

                <a
                  href="#bulk-orders"
                  className="group inline-flex items-center justify-center gap-[10px] bg-[var(--paper)] text-[var(--charcoal)] border border-[var(--line)] font-semibold px-[28px] py-[15px] rounded-[3px] hover:border-[var(--charcoal)] transition-all duration-300 text-[16px]"
                >
                  <span>Enquire for Bulk Orders</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Quick Specs Pills */}
              <div className="flex flex-wrap gap-[10px] text-[12px] font-semibold text-[var(--charcoal)]/80">
                <span className="bg-[var(--charcoal)]/5 px-[12px] py-[6px] rounded-[3px] border border-[var(--line)]">
                  80 Pages
                </span>
                <span className="bg-[var(--charcoal)]/5 px-[12px] py-[6px] rounded-[3px] border border-[var(--line)]">
                  Paperback Edition
                </span>
                <span className="bg-[var(--charcoal)]/5 px-[12px] py-[6px] rounded-[3px] border border-[var(--line)]">
                  Ages 6 to 14 & Families
                </span>
                <span className="bg-[var(--charcoal)]/5 px-[12px] py-[6px] rounded-[3px] border border-[var(--line)]">
                  ISBN: 978-81-69906-95-1
                </span>
                <span className="bg-[var(--charcoal)]/5 px-[12px] py-[6px] rounded-[3px] border border-[var(--line)]">
                  BlueRose Publishers
                </span>
              </div>
            </div>

            {/* Right: Book Cover Mockup */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative group max-w-[340px] md:max-w-[380px] w-full">
                {/* Visual backdrop shadow */}
                <div className="absolute -inset-4 bg-[var(--primary-green)]/15 rounded-[12px] blur-xl transform group-hover:scale-105 transition-transform duration-500" />
                
                <div className="relative bg-white p-[12px] pb-[16px] rounded-[6px] shadow-2xl border border-[var(--line)] transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="relative aspect-[1/1.48] w-full rounded-[3px] overflow-hidden bg-[var(--paper)] shadow-inner">
                    <Image
                      src="/book-cover.jpg"
                      alt="Baby Steps to Green Revolution Book Cover"
                      fill
                      className="object-cover"
                      priority
                      unoptimized
                    />
                  </div>
                  
                  <div className="mt-[16px] text-center">
                    <span className="text-[11px] font-bold text-[var(--brick)] tracking-wider uppercase block mb-[2px]">
                      Likhega India World Record Selection
                    </span>
                    <p className="text-[14px] font-semibold text-[var(--charcoal)]">
                      Available on Amazon India
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. THE STORY */}
      <section className="py-[72px] px-[32px] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-4xl text-left">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <span className="w-3 h-3 rounded-[3px] bg-[var(--primary-green)]" />
            <span className="text-[var(--charcoal)] font-semibold text-[14px]">The Origin</span>
          </div>

          <h2 className="text-[34px] md:text-[44px] font-bold tracking-[-0.01em] text-[var(--charcoal)] mb-[24px] leading-[1.2]">
            Why Baby Steps? The Story Behind the Book
          </h2>

          <div className="text-[17px] leading-[1.8] text-[var(--charcoal)] flex flex-col gap-[16px] font-normal">
            <p>
              While global summits debate distant climate targets, everyday roadsides outside our homes remain choked with waste. Children are taught eco-guilt without actionable tools.
            </p>
            <p className="font-medium text-[19px] md:text-[21px] text-[var(--primary-green)] italic border-l-4 border-[var(--primary-green)] pl-[18px] my-[6px]">
              &quot;We don&apos;t ask children to overhaul the world: just one small, correct daily habit, repeated together.&quot;
            </p>
            <p>
              <strong className="text-[var(--charcoal)] font-semibold">Baby Steps to Green Revolution</strong> turns environmental science into 20 simple, daily routines for children, homes, and classrooms.
            </p>
          </div>
        </div>
      </section>

      {/* 2.5 WHO BENEFITS MOST FROM THIS BOOK (HUMAN SUPPORT STRUCTURE) */}
      <section className="py-[72px] lg:py-[88px] px-[32px] bg-[var(--charcoal)]/5 border-b border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-[48px] gap-[24px]">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <span className="w-3 h-3 rounded-[3px] bg-[var(--brick)]" />
                <span className="text-[var(--charcoal)] font-semibold text-[14px] uppercase tracking-wider">
                  Everyday Changemakers
                </span>
              </div>
              <h2 className="text-[34px] md:text-[46px] font-bold tracking-tight text-[var(--charcoal)] mb-[16px] leading-[1.15]">
                Who Benefits Most from This Book
              </h2>
              <p className="text-[16px] md:text-[18px] text-[var(--muted)] leading-[1.65]">
                Environmental transformation begins when every person in the community has a role to play. Here is how the book equips and empowers each group.
              </p>
            </div>
            <div className="text-[13px] font-semibold text-[var(--charcoal)]/70 bg-white px-[16px] py-[8px] rounded-[3px] border border-[var(--line)] shadow-sm shrink-0">
              4 Core Circles of Impact
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {changemakerGroups.map((group, idx) => {
              const IconComponent = group.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[var(--paper)] rounded-[3px] overflow-hidden border border-[var(--line)] shadow-sm hover:border-[var(--primary-green)] hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
                >
                  {/* Top Visual Container with Gradient & Badges */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--charcoal)]">
                    <Image
                      src={group.img}
                      alt={group.role}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
                    
                    {/* Floating Top Badge */}
                    <div className="absolute top-[12px] left-[12px] z-20">
                      <span className="bg-[var(--charcoal)]/85 text-[var(--paper)] text-[11px] font-semibold uppercase tracking-wider px-[10px] py-[4px] rounded-[2px] backdrop-blur-sm border border-white/10">
                        {group.badge}
                      </span>
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-[14px] left-[14px] right-[14px] z-20 flex items-center gap-[10px] text-white">
                      <div className="w-8 h-8 rounded-[3px] bg-[var(--primary-green)] text-[var(--charcoal)] flex items-center justify-center shrink-0 shadow-sm">
                        <IconComponent size={16} strokeWidth={2.5} />
                      </div>
                      <h3 className="text-[19px] md:text-[20px] font-bold text-white leading-[1.2]">
                        {group.role}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-[20px] md:p-[24px] flex flex-col flex-grow justify-between bg-white">
                    <div>
                      <span className="text-[12px] font-bold text-[var(--brick)] uppercase tracking-wider block mb-[8px]">
                        {group.tag}
                      </span>
                      <p className="text-[14px] text-[var(--muted)] leading-[1.65] mb-[16px]">
                        {group.desc}
                      </p>
                    </div>

                    {/* Action Tagline Footer */}
                    <div className="pt-[14px] border-t border-[var(--line)] flex items-center justify-between text-[12px] font-semibold text-[var(--charcoal)]">
                      <span className="text-[var(--primary-green)]">{group.action}</span>
                      <span className="text-[var(--charcoal)]/50 group-hover:text-[var(--charcoal)] group-hover:translate-x-1 transition-all">
                        &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INSIDE THE BOOK */}
      <section className="py-[72px] px-[32px] bg-[var(--charcoal)] text-[var(--paper)] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-[56px]">
            <span className="text-[var(--primary-green)] font-bold text-[13px] uppercase tracking-wider block mb-[10px]">
              Inside The Book
            </span>
            <h2 className="text-[36px] md:text-[44px] font-bold tracking-tight mb-[16px] leading-[1.2]">
              6 Core Chapters You Can Put Into Practice Today
            </h2>
            <p className="text-[16px] text-[var(--paper)]/80 leading-[1.6]">
              A sneak peek into selected chapters from the book. Each chapter tackles a specific urban environmental challenge and delivers a clear, family-friendly action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
            {chapters.map((ch, idx) => {
              const IconComponent = ch.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-[var(--paper)] text-[var(--charcoal)] rounded-[3px] p-[28px] border border-[var(--line)] flex flex-col justify-between hover:border-[var(--primary-green)] transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-[16px]">
                      <span className="text-[12px] font-bold text-[var(--brick)] uppercase tracking-wider">
                        {ch.number}
                      </span>
                      <div className="w-10 h-10 rounded-[3px] bg-[var(--primary-green)]/15 text-[var(--primary-green)] flex items-center justify-center">
                        <IconComponent size={20} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h3 className="text-[22px] font-bold text-[var(--charcoal)] mb-[8px] leading-[1.3] group-hover:text-[var(--brick)] transition-colors">
                      {ch.title}
                    </h3>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wide bg-[var(--charcoal)]/5 px-[8px] py-[3px] rounded-[2px] mb-[16px]">
                      {ch.tag}
                    </span>

                    <p className="text-[15px] text-[var(--muted)] leading-[1.65] mb-[20px]">
                      {ch.excerpt}
                    </p>
                  </div>

                  <div className="pt-[16px] border-t border-[var(--line)]">
                    <span className="text-[12px] font-bold text-[var(--charcoal)] block mb-[4px]">
                      The Core Habit:
                    </span>
                    <p className="text-[13px] text-[var(--primary-green)] font-semibold leading-[1.5]">
                      {ch.takeaway}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-[48px]">
            <Link
              href="/insights/the-proud-3-dustbins-owner"
              className="inline-flex items-center gap-[8px] text-[var(--primary-green)] hover:text-white font-semibold text-[16px] transition-colors"
            >
              <span>Read the full chapter excerpt on our blog: The Proud 3 Dustbins Owner</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LEARNING OUTCOMES - 3 POINTERS & IMAGE STRUCTURE */}
      <section className="py-[72px] lg:py-[88px] px-[32px] border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="container mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="max-w-3xl mb-[48px] lg:mb-[64px]">
            <div className="inline-flex items-center gap-[8px] px-[12px] py-[6px] rounded-[3px] bg-[var(--primary-green)]/15 border border-[var(--primary-green)]/30 text-[var(--charcoal)] font-semibold text-[13px] mb-[16px]">
              <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]" />
              <span>Educational Value</span>
            </div>
            <h2 className="text-[34px] md:text-[48px] font-bold tracking-tight text-[var(--charcoal)] mb-[16px] leading-[1.15]">
              What Children and Young Readers Take Away
            </h2>
            <p className="text-[17px] md:text-[19px] text-[var(--muted)] leading-[1.65]">
              Moving beyond passive memorization to build true scientific literacy, civic accountability, and personal pride through 3 foundational pillars.
            </p>
          </div>

          {/* 2-Column Layout: Left (3 Pointers) + Right (Paired Visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-stretch">
            
            {/* Left: 3 Pointers Accordion */}
            <div className="lg:col-span-7 flex flex-col gap-[16px]">
              {educationalOutcomes.map((item, idx) => {
                const isActive = activeOutcomeIndex === idx;
                const IconComponent = item.icon;

                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveOutcomeIndex(idx)}
                    className={`rounded-[3px] transition-all duration-300 cursor-pointer overflow-hidden ${
                      isActive
                        ? "bg-white border-2 border-[var(--primary-green)] shadow-md p-[24px] md:p-[28px]"
                        : "bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--charcoal)]/30 hover:bg-white/60 p-[20px] md:p-[24px]"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-[16px]">
                      <div className="flex items-center gap-[16px]">
                        <div
                          className={`w-12 h-12 md:w-14 md:h-14 rounded-[3px] flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "bg-[var(--primary-green)] text-[var(--charcoal)] shadow-sm"
                              : "bg-[var(--charcoal)]/5 text-[var(--charcoal)]"
                          }`}
                        >
                          <IconComponent size={24} strokeWidth={isActive ? 2.5 : 2} />
                        </div>
                        <div>
                          <span className={`text-[12px] font-bold uppercase tracking-wider block mb-[2px] ${
                            isActive ? "text-[var(--brick)]" : "text-[var(--muted)]"
                          }`}>
                            {item.number}
                          </span>
                          <h3 className={`text-[20px] md:text-[23px] font-bold leading-[1.25] transition-colors ${
                            isActive ? "text-[var(--charcoal)]" : "text-[var(--charcoal)]/85"
                          }`}>
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "rotate-180 bg-[var(--charcoal)] text-white"
                            : "bg-[var(--charcoal)]/5 text-[var(--charcoal)]"
                        }`}
                      >
                        <ChevronDown size={18} />
                      </div>
                    </div>

                    {/* Expandable Content for Active Pointer */}
                    {isActive && (
                      <div className="mt-[20px] pt-[20px] border-t border-[var(--line)]">
                        <p className="text-[14px] font-semibold text-[var(--primary-green)] italic mb-[10px]">
                          {item.subtitle}
                        </p>
                        <p className="text-[15px] md:text-[16px] text-[var(--charcoal)]/80 leading-[1.7] mb-[18px]">
                          {item.desc}
                        </p>
                        <div className="p-[14px] rounded-[3px] bg-[var(--charcoal)]/5 border-l-4 border-[var(--primary-green)] text-[14px] text-[var(--charcoal)] leading-relaxed">
                          <strong className="font-semibold text-[var(--charcoal)]">Core Takeaway: </strong>
                          {item.takeaway}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right: Paired Image with Dynamic Context */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px] lg:min-h-[460px] rounded-[3px] overflow-hidden border border-[var(--line)] shadow-xl bg-[var(--charcoal)] group">
                <Image
                  key={educationalOutcomes[activeOutcomeIndex].img}
                  src={educationalOutcomes[activeOutcomeIndex].img}
                  alt={educationalOutcomes[activeOutcomeIndex].imgAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  unoptimized
                />
                
                {/* Gradient Overlay for Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent z-10" />

                {/* Top Badge */}
                <div className="absolute top-[20px] left-[20px] z-20">
                  <span className="bg-[var(--charcoal)]/85 text-[var(--paper)] text-[12px] font-semibold uppercase tracking-wider px-[12px] py-[6px] rounded-[2px] backdrop-blur-sm border border-white/10 flex items-center gap-[6px]">
                    <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]" />
                    <span>{educationalOutcomes[activeOutcomeIndex].badge}</span>
                  </span>
                </div>

                {/* Bottom Caption & Selector Indicators */}
                <div className="absolute bottom-[20px] left-[20px] right-[20px] z-20 text-white">
                  <div className="text-[13px] font-medium text-[var(--primary-green)] uppercase tracking-wider mb-[4px]">
                    {educationalOutcomes[activeOutcomeIndex].number} in Action
                  </div>
                  <h4 className="text-[20px] md:text-[22px] font-bold text-white leading-[1.25] mb-[6px]">
                    {educationalOutcomes[activeOutcomeIndex].caption}
                  </h4>
                  <p className="text-[13px] text-white/80 line-clamp-2">
                    {educationalOutcomes[activeOutcomeIndex].takeaway}
                  </p>

                  {/* Indicator Pills for Quick Toggle */}
                  <div className="flex items-center gap-[8px] mt-[16px] pt-[12px] border-t border-white/20">
                    {educationalOutcomes.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveOutcomeIndex(i);
                        }}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeOutcomeIndex === i
                            ? "w-8 bg-[var(--primary-green)]"
                            : "w-2 bg-white/40 hover:bg-white/80"
                        }`}
                        aria-label={`Switch to Pillar ${i + 1}`}
                      />
                    ))}
                    <span className="text-[11px] text-white/60 ml-auto font-medium">
                      Pillar {activeOutcomeIndex + 1} of 3
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. IN PRACTICE: CHILDREN & COMMUNITIES INTERACTING WITH THE BOOK */}
      <section className="py-[72px] px-[32px] bg-[var(--paper)] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-[48px] gap-[24px]">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <span className="w-3 h-3 rounded-[3px] bg-[var(--primary-green)]" />
                <span className="text-[var(--charcoal)] font-semibold text-[14px]">In Practice</span>
              </div>
              <h2 className="text-[34px] md:text-[44px] font-bold tracking-tight text-[var(--charcoal)] mb-[16px] leading-[1.2]">
                How Children and Young Readers Connect with the Book
              </h2>
              <p className="text-[16px] text-[var(--muted)] leading-[1.65]">
                From classroom workshops to on-ground roadside drives: seeing the 20 habits come alive through youth action, school presentations, and neighborhood environmental care.
              </p>
            </div>
            <div className="text-[13px] font-semibold text-[var(--brick)] bg-[var(--brick)]/10 px-[16px] py-[8px] rounded-[3px] border border-[var(--brick)]/20 shrink-0">
              Interactive Community Showcase
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[28px]">
            {[
              {
                title: "Mount Carmel 'Sociopreneur' Jury",
                tag: "School Innovation",
                desc: "Class 7 & 8 students presenting practical ideas for urban sustainability and waste minimization inspired by the book's grassroots principles.",
                img: "mount_carmel.png",
                span: "lg:col-span-2"
              },
              {
                title: "DAV Institute NSS Awareness",
                tag: "Youth Leadership",
                desc: "Engaging university students and young volunteers on source segregation and the '3 Dustbins' protocol.",
                img: "dav_institute_nss.jpg",
                span: "lg:col-span-1"
              },
              {
                title: "Living the 20 Habits",
                tag: "Hands-on Habit",
                desc: "Children getting their hands dirty with organic soil, sapling basins, and micro-gardening at home and school.",
                img: "gallery_144.jpg",
                span: "lg:col-span-1"
              },
              {
                title: "Sarhaul Civic & Waste Drives",
                tag: "Neighborhood Action",
                desc: "Community youth and residents actively reporting civic issues and taking charge of local waste bins.",
                img: "sarhaul_4.jpg",
                span: "lg:col-span-1"
              },
              {
                title: "Nurturing Beyond Planting",
                tag: "Continued Care",
                desc: "Instilling the long-term responsibility of regular watering and roadside care among young environmental stewards.",
                img: "gallery_126.jpg",
                span: "lg:col-span-1"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className={`${item.span} group relative bg-[var(--paper)] rounded-[3px] overflow-hidden border border-[var(--line)] shadow-sm hover:border-[var(--primary-green)] transition-all duration-300 flex flex-col`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5">
                  <Image
                    src={`/gallery/${item.img}`}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute top-[12px] left-[12px] z-10">
                    <span className="bg-[var(--charcoal)]/85 text-[var(--paper)] text-[11px] font-semibold uppercase tracking-wider px-[10px] py-[4px] rounded-[2px] backdrop-blur-sm border border-white/10">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <div className="p-[20px] flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[19px] font-bold text-[var(--charcoal)] mb-[6px] group-hover:text-[var(--brick)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[var(--muted)] leading-[1.6]">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-[14px] pt-[12px] border-t border-[var(--line)] flex items-center justify-between text-[12px] text-[var(--charcoal)]/60 font-medium">
                    <span>Photo {idx + 1} of 5</span>
                    <span className="text-[var(--primary-green)] font-semibold">Active Practice</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT THE AUTHOR */}
      <section className="py-[72px] px-[32px] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] items-center">
            
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-[3px] overflow-hidden border border-[var(--line)] shadow-lg bg-[var(--charcoal)]">
                <Image
                  src="/founder.jpg"
                  alt="Seema Chowdhry Dhawan"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col">
              <div className="flex items-center gap-[8px] mb-[12px]">
                <span className="w-3 h-3 rounded-[3px] bg-[var(--primary-green)]" />
                <span className="text-[var(--charcoal)] font-semibold text-[14px]">Meet the Author</span>
              </div>

              <h2 className="text-[34px] md:text-[44px] font-bold text-[var(--charcoal)] mb-[12px] leading-[1.2]">
                Seema Chowdhry Dhawan
              </h2>

              <p className="text-[15px] font-semibold text-[var(--brick)] uppercase tracking-wider mb-[20px]">
                Founder, The Roadsides | Wharton Online & IIM Calcutta Alumna | VP, WICCI Corporate Sustainability Council
              </p>

              <div className="text-[16px] leading-[1.75] text-[var(--charcoal)] flex flex-col gap-[16px] font-normal mb-[28px]">
                <p>
                  Seema spent decades working across corporate strategy and ESG frameworks before she paused to look at India&apos;s urban roadsides and decided to start an on-ground revolution. As Founder of The Roadsides, she leads tree-planting, nurturing, and circular waste initiatives across Faridabad and the Delhi NCR.
                </p>
                <p>
                  Her contribution through <em>Baby Steps to Green Revolution</em> was recognized by the Asia and World Records at the Likhega India Conclave, celebrating literature that creates real social and environmental impact.
                </p>
              </div>

              <Link
                href="/founder"
                className="group inline-flex items-center gap-[8px] text-[var(--charcoal)] font-bold text-[15px] hover:text-[var(--primary-green)] transition-colors w-fit"
              >
                <span>Read Seema&apos;s Full Founder Story</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 7. ABOUT THE NGO (THE ROADSIDES) */}
      <section className="py-[72px] px-[32px] bg-[var(--charcoal)] text-[var(--paper)] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] items-center">
            
            <div className="lg:col-span-7">
              <span className="text-[var(--primary-green)] font-bold text-[13px] uppercase tracking-wider block mb-[12px]">
                The Living Proof
              </span>
              <h2 className="text-[34px] md:text-[44px] font-bold mb-[20px] leading-[1.2]">
                About The Roadsides Foundation
              </h2>
              <p className="text-[16px] text-[var(--paper)]/80 leading-[1.7] mb-[20px]">
                The book is not theory; it is the philosophical blueprint of our registered Section 8 non-profit organization. We work sector by sector to make India&apos;s roadsides walkable, clean, and green.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] my-[28px]">
                <div className="border border-[var(--paper)]/15 rounded-[3px] p-[20px] bg-white/5">
                  <h4 className="font-bold text-[18px] text-[var(--primary-green)] mb-[6px]">Plantation & Nurturing</h4>
                  <p className="text-[14px] text-[var(--paper)]/70">
                    Not just planting saplings, but committing to watering, pruning, and long-term tree survival in Faridabad.
                  </p>
                </div>

                <div className="border border-[var(--paper)]/15 rounded-[3px] p-[20px] bg-white/5">
                  <h4 className="font-bold text-[18px] text-[var(--primary-green)] mb-[6px]">Textile & Waste Recovery</h4>
                  <p className="text-[14px] text-[var(--paper)]/70">
                    Partnering with The Modern School, K.L. Mehta College, and Saahas Zero Waste to divert cloth from landfills.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-[16px]">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[28px] py-[13px] rounded-[3px] hover:bg-white transition-all text-[15px]"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-[8px] justify-center border border-[var(--paper)]/30 text-[var(--paper)] font-semibold px-[28px] py-[13px] rounded-[3px] hover:border-white transition-all text-[15px]"
                >
                  <span>About the Foundation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-[3px] overflow-hidden border border-[var(--paper)]/20 shadow-2xl">
                <Image
                  src="/gallery/gallery_126.jpg"
                  alt="The Roadsides Volunteers in Action"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. INSTITUTIONAL & BULK ORDERS */}
      <section id="bulk-orders" className="py-[72px] px-[32px] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-[48px]">
            <span className="text-[var(--brick)] font-bold text-[13px] uppercase tracking-wider block mb-[10px]">
              Institutional Enquiries
            </span>
            <h2 className="text-[34px] md:text-[44px] font-bold text-[var(--charcoal)] mb-[16px] leading-[1.2]">
              Bulk Orders for Schools, Eco-Clubs & Organizations
            </h2>
            <p className="text-[16px] text-[var(--muted)] leading-[1.65] max-w-2xl mx-auto">
              Equip your classrooms, employee initiatives, or community libraries with copies of &quot;Baby Steps to Green Revolution&quot;. We provide customized institutional pricing and author-led interactive reading sessions.
            </p>
          </div>

          <div className="bg-[var(--paper)] border border-[var(--line)] rounded-[3px] p-[32px] md:p-[48px] shadow-sm">
            {formStatus === "success" ? (
              <div className="bg-[#e8f5e9] border border-[#a5d6a7] text-[#2e7d32] p-[32px] rounded-[3px] flex flex-col items-center text-center">
                <CheckCircle2 size={48} className="mb-[16px] text-[#2e7d32]" />
                <h3 className="text-[22px] font-bold mb-[8px]">Enquiry Received!</h3>
                <p className="text-[15px] text-[#2e7d32]/90 max-w-md mb-[24px]">
                  Thank you for your interest. Our institutional relations team will contact you shortly with bulk pricing details, shipping arrangements, and workshop options.
                </p>
                <button
                  type="button"
                  onClick={() => setFormStatus("idle")}
                  className="text-[14px] font-bold underline hover:no-underline text-[#2e7d32]"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleBulkSubmit} className="flex flex-col gap-[20px]">
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                {formStatus === "error" && (
                  <div className="bg-[#ffebee] border border-[#ef9a9a] text-[#c62828] p-[16px] rounded-[3px] flex items-center gap-[12px]">
                    <AlertCircle size={20} className="shrink-0" />
                    <p className="text-[14px]">{formError}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                  <div>
                    <label htmlFor="bulk-name" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                      Contact Person Name <span className="text-[var(--brick)]">*</span>
                    </label>
                    <input
                      id="bulk-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Principal Anita Sharma"
                      className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="bulk-email" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                      Email Address <span className="text-[var(--brick)]">*</span>
                    </label>
                    <input
                      id="bulk-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. contact@school.edu.in"
                      className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
                  <div>
                    <label htmlFor="bulk-org" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                      Institution / Organization <span className="text-[var(--brick)]">*</span>
                    </label>
                    <input
                      id="bulk-org"
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Delhi Public School"
                      className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="bulk-type" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                      Institution Type
                    </label>
                    <select
                      id="bulk-type"
                      value={formData.orderType}
                      onChange={(e) => setFormData({ ...formData, orderType: e.target.value })}
                      className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)]"
                    >
                      <option>School / Educational Institution</option>
                      <option>College / University</option>
                      <option>Corporate CSR / HR</option>
                      <option>NGO / Community Library</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bulk-qty" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                      Estimated Copies
                    </label>
                    <select
                      id="bulk-qty"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)]"
                    >
                      <option>25 - 50 copies</option>
                      <option>50 - 100 copies</option>
                      <option>100 - 250 copies</option>
                      <option>250+ copies</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="bulk-msg" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
                    Specific Requirements or Questions (Optional)
                  </label>
                  <textarea
                    id="bulk-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your event, delivery timeline, or if you would like to request an author session for your students..."
                    className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "loading"}
                  className="group inline-flex items-center gap-[10px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-bold px-[32px] py-[14px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] min-h-[46px] w-full sm:w-auto self-start disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === "loading" ? "Submitting Enquiry..." : "Submit Institutional Enquiry"}
                  {formStatus !== "loading" && <Send size={16} strokeWidth={2.5} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="py-[72px] px-[32px] border-b border-[var(--line)]">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-[48px]">
            <span className="text-[var(--primary-green)] font-bold text-[13px] uppercase tracking-wider block mb-[10px]">
              Frequently Asked Questions
            </span>
            <h2 className="text-[34px] md:text-[44px] font-bold text-[var(--charcoal)] mb-[16px] leading-[1.2]">
              Everything You Need to Know
            </h2>
          </div>

          <div className="flex flex-col gap-[16px]">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="border border-[var(--line)] rounded-[3px] bg-[var(--paper)] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left p-[20px] md:p-[24px] flex justify-between items-center gap-[16px] font-bold text-[18px] text-[var(--charcoal)] hover:text-[var(--brick)] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[var(--brick)]" : "text-[var(--muted)]"}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-[20px] md:px-[24px] pb-[24px] text-[15px] text-[var(--muted)] leading-[1.7] border-t border-[var(--line)]/50 pt-[16px]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION CTA */}
      <section className="py-[88px] px-[32px] bg-[var(--charcoal)] text-[var(--paper)]">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-[var(--paper)] text-[var(--charcoal)] rounded-[6px] p-[36px] md:p-[56px] border border-[var(--line)] flex flex-col md:flex-row items-center justify-between gap-[40px] shadow-2xl">
            
            <div className="max-w-xl">
              <span className="text-[var(--brick)] font-bold text-[12px] uppercase tracking-wider block mb-[8px]">
                Start Your Family&apos;s Journey Today
              </span>
              <h2 className="text-[32px] md:text-[42px] font-extrabold text-[var(--charcoal)] mb-[16px] leading-[1.15]">
                Ready to take your first baby step?
              </h2>
              <p className="text-[16px] text-[var(--muted)] leading-[1.65] mb-[24px]">
                Order your copy of &quot;Baby Steps to Green Revolution&quot; on Amazon India. 80 pages of actionable, joyful habits that make a lifelong difference in your home, school, and neighborhood.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-[16px]">
                <a
                  href="https://www.amazon.in/Steps-Green-Revolution-Chowdhry-Dhawan/dp/8169906954"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-[10px] bg-[var(--primary-green)] text-[var(--charcoal)] font-bold px-[32px] py-[15px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[16px] shadow-sm"
                >
                  <span>Buy on Amazon India</span>
                  <ExternalLink size={18} strokeWidth={2.5} />
                </a>

                <a
                  href="#bulk-orders"
                  className="inline-flex items-center justify-center gap-[8px] border border-[var(--line)] bg-[var(--paper)] text-[var(--charcoal)] font-semibold px-[24px] py-[15px] rounded-[3px] hover:border-[var(--charcoal)] transition-colors text-[15px]"
                >
                  <span>Enquire for Bulk Orders</span>
                </a>
              </div>
            </div>

            <div className="w-[180px] md:w-[220px] shrink-0">
              <div className="relative aspect-[1/1.48] w-full rounded-[3px] overflow-hidden shadow-xl border border-[var(--line)] bg-white">
                <Image
                  src="/book-cover.jpg"
                  alt="Baby Steps to Green Revolution Cover"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
