"use client";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  ChevronRight,
  ClipboardList,
  Cpu,
  ExternalLink,
  Landmark,
  Layers,
  PhoneCall,
  ShieldCheck,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Clients,
  EXECUTION_MODEL,
  EXPERTISE_FIELDS,
  HSE_SCOPE,
  INDUSTRIES,
  LEADERSHIP,
  PRINCIPLES,
  RESOURCES,
  SERVICES,
  TRUST_STRIP,
} from "@/lib/site-content";
import { Reveal } from "../reveal";
import {
  Eyebrow,
  LinkButton,
  Section,
  SectionHeader,
  btnGold,
  btnOutline,
} from "../primitives";
import {
  CapabilityCard,
  IndustryCard,
  LeadershipCard,
  ServiceCard,
} from "../cards";
import engineeringImg from "@/public/assets/images/engineering.jpg";

import Image from "next/image";
import { Button } from "../ui/button";
import { useEffect, useRef } from "react";

const STRIP_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Users,
  Cpu,
  ClipboardList,
  Truck,
  ShieldCheck,
  BadgeCheck,
};

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-soft">
      <div className="container-x grid grid-cols-2 gap-px overflow-hidden md:grid-cols-3 xl:grid-cols-6">
        {TRUST_STRIP.map((item, i) => {
          const Ico = STRIP_ICONS[item.icon] ?? ShieldCheck;
          return (
            <Reveal
              key={item.label}
              delay={i * 60}
              className="flex items-center gap-3 py-7 pr-4"
            >
              <Ico className="h-5 w-5 shrink-0 text-gold" />
              <span className="min-w-0 text-[0.82rem] font-semibold leading-tight text-navy">
                {item.label}
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <Section className="py-8 lg:pb-12">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>About Instant Shield</Eyebrow>
          <Reveal>
            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] text-navy sm:text-4xl lg:text-[2.75rem]">
              Built on Experience.
              <br />
              Driven by Capability.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 text-base leading-relaxed text-slate sm:text-lg">
              Instant Shield Security Ltd holds substantial human and material
              resources — infrastructure, finance, a controlled working
              environment, certified skilled personnel, technical know-how and
              an established quality policy.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Our consultants are seasoned professionals with many years of
              practice, and our administrative, technical and field personnel
              have worked as a team long enough to guarantee fluidity of
              operation and successful execution of projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/about" variant="outlineDark">
                Company Overview
              </LinkButton>
              <LinkButton href="/projects">Our Projects</LinkButton>
            </div>
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {RESOURCES.map((r, i) => (
            <CapabilityCard
              key={r.title}
              title={r.title}
              body={r.body}
              index={i}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CapabilitiesSection({
  limit,
  showHeader,
}: {
  limit?: number;
  showHeader?: boolean;
}) {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <Section tone="soft">
      <div className="container-x">
        {showHeader && (
          <SectionHeader
            eyebrow="Featured Product Categories"
            title="Products for demanding environments"
            intro="From security and protective services to specialized equipment, vehicles and project delivery — providing integrated solutions for complex operational requirements."
          />
        )}

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <ServiceCard key={s.slug} {...s} index={i} />
          ))}
        </div>
        {limit ? (
          <Reveal className="mt-12">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-navy"
            >
              View all products
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}

export function ProductShowcaseSection({
  catalog = false,
}: {
  catalog?: boolean;
}) {
  const PRODUCT_CATEGORIES = catalog ? SERVICES : SERVICES.slice(0, 4);
  return (
    <Section tone={catalog ? "light" : "soft"} className="pb-8 sm:pb-8 lg:pb-8">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow={
              catalog ? "Equipment Supply" : "Featured Product Categories"
            }
            title={
              catalog
                ? "Equipment selected to specification"
                : "Products for demanding environments"
            }
            intro={
              catalog
                ? "Explore key supply categories. Final selection and configuration are discussed against each client brief."
                : "From security and protective services to specialized equipment, vehicles and project delivery — providing integrated solutions for complex operational requirements."
            }
          />
          {!catalog ? (
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-navy"
            >
              View all categories
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </div>
        <div
          className={cn(
            "mt-12 grid gap-5",
            catalog ? "sm:grid-cols-2" : "md:grid-cols-12",
          )}
        >
          {PRODUCT_CATEGORIES.map((item, index) => (
            <article
              id={item.slug}
              key={item.slug}
              className={cn(
                "group min-w-0 overflow-hidden border border-border bg-card",
                !catalog &&
                  (index === 0
                    ? "md:col-span-7"
                    : index === 1
                      ? "md:col-span-5"
                      : "md:col-span-6"),
              )}
            >
              <div className="overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1536}
                  height={1024}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  Category {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
                  {item.body}
                </p>
                {/* {catalog ? (
                  <Link
                    href="/contact"
                    className="group/link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy"
                  >
                    Discuss a requirement
                    <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover/link:translate-x-1" />
                  </Link>
                ) : ( */}
                <Link
                  href={`/products/${item.slug}`}
                  className="group/link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy"
                >
                  Explore category
                  <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover/link:translate-x-1" />
                </Link>
                {/* )} */}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate">
          Product imagery is illustrative. Availability, materials, finishes and
          specifications are confirmed with each enquiry.
        </p>
      </div>
    </Section>
  );
}

export function ProtectionSection() {
  const pillars = [
    "General Military",
    "Para-Military",
    "Kitting",
    "Personnel Protection",
  ];
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="grid-motif absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeader
            tone="dark"
            eyebrow="Security & Protection"
            title="Protection Built Around People, Preparation and Precision."
            intro="Instant Shield deploys experienced personnel and structured operating procedures suited to demanding security environments. Every assignment begins with assessment, planning and clearly defined lines of responsibility."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal
                key={p}
                delay={i * 80}
                className="glass-panel flex items-center gap-3 rounded-xl px-5 py-4"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-sm font-semibold text-white">{p}</span>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className={btnGold}>
              Request a Consultation
            </Link>
            <Link href="/projects" className={btnOutline}>
              Explore Projects
            </Link>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-2xl border border-white/10">
            {/* <Image
              src={protectionImg}
              alt="Protective detail escorting an executive through a corporate lobby"
              width={1408}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            /> */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold">
                Operational Discipline
              </p>
              <p className="mt-2 max-w-sm text-sm text-white/75">
                Assessment, planning, briefing and supervision on every
                deployment.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function ManpowerSection() {
  return (
    <Section>
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl">
            {/* <Image
              src={controlRoomImg}
              alt="Security operators monitoring a control room video wall"
              width={1408}
              height={912}
              loading="lazy"
              className="h-full w-full object-cover"
            /> */}
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Manpower & Expertise"
            title="People Are Our Operational Advantage"
            intro="A large pool of experienced, highly trained experts spread across business, management, science, engineering and technology — most with several years of accumulated skill and know-how."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {EXPERTISE_FIELDS.map((f, i) => (
              <Reveal key={f} delay={i * 50}>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  {f}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function LeadershipSection() {
  return (
    <Section>
      <div className="container-x">
        <SectionHeader
          eyebrow="Management Team"
          title="Manpower & Expertise"
          intro="A large pool of experienced, highly trained experts spread across business, management, science, engineering and technology — most with several years of accumulated skill and know-how."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP.map((m, i) => (
            <LeadershipCard key={m.role} {...m} index={i} />
          ))}
        </div>
        {/* <Reveal className="mt-10">
          <p className="rounded-2xl border-l-2 border-gold bg-soft p-6 text-sm leading-relaxed text-slate">
            Content note: this section is structured for direct editing. Replace
            each placeholder with the confirmed name, position and biography
            supplied by Instant Shield Security Ltd.
          </p>
        </Reveal> */}
      </div>
    </Section>
  );
}

export function PrinciplesSection() {
  return (
    <Section tone="soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="Our Approach"
          title="Our Operating Principles"
          intro="Six commitments that govern how we accept, plan and deliver work."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 90}
              className="group bg-background p-8"
            >
              <span className="font-display text-3xl font-extrabold text-gold/40 transition-colors duration-500 group-hover:text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-bold text-navy">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function MissionVisionSection() {
  const blocks = [
    {
      icon: Target,
      title: "Vision",
      body: "[Editable placeholder] To be the reference partner for integrated security, technical and project services across Nigeria's public and private institutions.",
    },
    {
      icon: Layers,
      title: "Mission",
      body: "[Editable placeholder] To deliver dependable, well-supervised services through competent personnel, disciplined execution and honest client relationships.",
    },
    {
      icon: BadgeCheck,
      title: "Core Values",
      body: "Competency · Integrity · Accountability · Quality · Respect for people and the environment.",
    },
    {
      icon: ClipboardList,
      title: "Objectives",
      body: "[Editable placeholder] Sustain quality performance on every contract, strengthen technical capacity, and continuously improve operating standards.",
    },
  ];
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="diagonal-motif absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeader
          tone="dark"
          eyebrow="Corporate Direction"
          title="Vision, Mission, Values & Objectives"
          intro="The framework that shapes how the company positions itself and measures its own performance."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 90}>
              <div className="glass-panel h-full rounded-2xl p-8 transition-colors duration-400 hover:border-gold/40">
                <b.icon className="h-6 w-6 text-gold" />
                <h3 className="mt-6 text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {b.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ExecutionModelSection() {
  return (
    <Section>
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Execution Model"
            title="Flexible Contract Execution"
            intro="Company policy allows work to be undertaken and executed directly or indirectly, through the deputation of personnel under agreements or subcontracts."
          />
        </div>
        <div className="grid gap-5 lg:col-span-7">
          {EXECUTION_MODEL.map((m, i) => (
            <Reveal key={m.title} delay={i * 90}>
              <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-7 transition-all duration-400 hover:border-gold/50 hover:shadow-[var(--shadow-soft)]">
                <span className="font-display text-2xl font-extrabold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-navy">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {m.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function FinancialSection() {
  const funds = [
    { icon: Building2, label: "Company Funds" },
    { icon: Landmark, label: "Bank Funds" },
    { icon: Banknote, label: "Client Funds" },
  ];
  return (
    <Section tone="soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="Capacity"
          title="Financial & Operational Capacity"
          intro="Contracts are executed using a combination of funding routes, matched to scope and schedule."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {funds.map((f, i) => (
            <Reveal key={f.label} delay={i * 90}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-7">
                <f.icon className="h-6 w-6 shrink-0 text-gold" />
                <p className="text-base font-semibold text-navy">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="mt-6">
          <p className="rounded-2xl border-l-2 border-gold bg-card p-7 text-sm leading-relaxed text-slate">
            Established banking relationships support project execution and
            operational financing.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

export function HSESection() {
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="grid-motif absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeader
          tone="dark"
          eyebrow="HSE & Quality"
          title="Quality, Health, Safety & Environmental Responsibility"
          intro="A framework applied across the value chain — from procurement of raw materials to contractor management and project close-out."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {HSE_SCOPE.map((h, i) => (
            <Reveal key={h} delay={(i % 4) * 70} className="bg-navy p-7">
              <span className="text-[0.7rem] font-bold tracking-[0.2em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-sm font-semibold leading-snug text-white">
                {h}
              </h3>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="mt-10">
          <div className="glass-panel rounded-2xl p-8 lg:p-10">
            <h3 className="text-lg font-bold text-white">Quality Policy</h3>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/70">
              Instant Shield Security Ltd is committed to delivering quality
              services through competent personnel, continuous review of
              performance, operational discipline, accountability to clients and
              continual improvement of our systems and methods.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function IndustriesSection() {
  return (
    <Section tone="dark" className="overflow-hidden">
      <div
        className="diagonal-motif absolute inset-y-0 left-0 w-1/3"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <SectionHeader
          tone="dark"
          eyebrow="Industries"
          title="Industries We Serve"
          intro="Delivery experience shaped by the standards of regulated, high-accountability sectors."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.map((n, i) => (
            <IndustryCard key={n} name={n} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CTASection({
  title = "Looking for a specific product specification?",
  body = "Share the category, intended use and required specification with our team to begin a supply discussion.",
  btnText = "Project Experience",
  btnHref = "/projects",
}: {
  title?: string;
  body?: string;
  btnText?: string;
  btnHref?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={engineeringImg}
        alt=""
        aria-hidden="true"
        width={1408}
        height={1008}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/92" />
      <div className="container-x relative py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
              {body}
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end"
          >
            <Link href="/contact" className={btnGold}>
              Request a Consultation
            </Link>
            <Link href={btnHref} className={btnOutline}>
              {btnText}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function InlineNote({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn("text-xs uppercase tracking-[0.2em] text-slate", className)}
    >
      {children}
    </p>
  );
}

export function QualityPolicySection() {
  return (
    <Section>
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Quality Policy"
            title="Our Commitment"
            intro="We are committed to top-quality services, competency, continuous quality review, optimum value on human assets and the environment, trust & accountability, and the highest ethics & integrity in every engagement."
          />
        </div>
        <Reveal delay={100} className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
            <h3 className="text-lg font-bold text-navy">Policy in Practice</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Our quality framework governs procurement, operational integrity,
              handling, waste disposal, reuse, recycling, project development,
              commercial agreements and contractor management.
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-navy"
            >
              Full Policy
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function EmergencyAwarenessSection() {
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="diagonal-motif absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow>Public Safety</Eyebrow>
          <Reveal>
            <h2 className="mt-5 max-w-3xl text-balance text-3xl font-extrabold leading-[1.1] text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
              See Something Suspicious?{" "}
              <span className="text-gold">Speak Up.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
              If you notice a threat or activity that could endanger lives or
              property, contact the appropriate authorities directly and
              promptly.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/60">
              This website is not an emergency reporting channel. Do not wait
              for a response here when someone may be in immediate danger.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-5">
          <div className="glass-panel border-l-2 border-alert p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase text-gold">
              National emergency number
            </p>
            <p className="mt-3 font-display text-6xl font-extrabold leading-none text-primary-foreground">
              112
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Nigeria’s national numbering plan designates 112 for police,
              ambulance, fire, road safety, civil defence and emergency
              management responses.
            </p>
            <Button
              // asChild
              className="mt-6 h-12 w-full bg-alert text-primary-foreground hover:bg-alert/90"
            >
              <Link
                href="tel:112"
                aria-label="Call Nigeria’s national emergency number 112"
                className="flex h-full w-full items-center justify-center gap-2 text-sm font-semibold text-white!"
              >
                <PhoneCall aria-hidden="true" />
                Call 112
              </Link>
            </Button>
            <Link
              href="https://ncc.gov.ng/media/1065/view"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-medium text-gray-300! transition-colors hover:text-gold"
            >
              Number information from the Nigerian Communications Commission
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function ClientLogoSlider() {
  const rows = [Clients, [...Clients].reverse()];
  const logoRows = useRef<Array<HTMLDivElement | null>>([]);
  const pausedRows = useRef([false, false]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const initialWidths = logoRows.current.map((row) =>
      row ? row.scrollWidth / 2 : 0,
    );

    logoRows.current.forEach((row, index) => {
      const loopWidth = initialWidths[index] ?? 0;
      if (row && index === 1 && loopWidth > 0) row.scrollLeft = loopWidth;
    });

    let frameId = 0;
    let previousFrame = 0;

    const animate = (time: number) => {
      if (!prefersReducedMotion) {
        const elapsed =
          previousFrame === 0 ? 0 : Math.min(time - previousFrame, 50);
        previousFrame = time;

        logoRows.current.forEach((row, index) => {
          const loopWidth = initialWidths[index] ?? 0;
          if (!row || loopWidth === 0 || pausedRows.current[index]) return;

          if (index === 0) {
            row.scrollLeft += elapsed * 0.04;
            if (row.scrollLeft >= loopWidth) row.scrollLeft -= loopWidth;
          } else {
            row.scrollLeft -= elapsed * 0.04;
            if (row.scrollLeft <= 0) row.scrollLeft += loopWidth;
          }
        });
      }

      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const scrollRows = (direction: -1 | 1) => {
    logoRows.current.forEach((row) => {
      if (!row) return;
      const loopWidth = row.scrollWidth / 2;
      if (loopWidth === 0) return;
      const nextPosition = (row.scrollLeft + direction * 280) % loopWidth;
      row.scrollLeft =
        nextPosition < 0 ? nextPosition + loopWidth : nextPosition;
    });
  };

  const getMonogram = (name: string) =>
    name
      .split(/[\s/,&()]+/)
      .filter(
        (word) => word && !["of", "the", "and"].includes(word.toLowerCase()),
      )
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 3);

  return (
    <section className="overflow-hidden bg-background py-7">
      <div className="container-x">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="mt-2 text-lg font-bold text-gold">
              Clients & partners
            </h2>
          </div>
        </div>
        <div
          className="mt-4 space-y-2"
          role="group"
          aria-label="Client names and logo marks"
        >
          {rows.map((clients, rowIndex) => (
            <div
              key={rowIndex}
              ref={(element) => {
                logoRows.current[rowIndex] = element;
              }}
              className="client-logo-scroll"
              role="region"
              aria-label={`Client and partner names, row ${rowIndex + 1}`}
              tabIndex={0}
              onPointerEnter={() => {
                pausedRows.current[rowIndex] = true;
              }}
              onPointerLeave={() => {
                pausedRows.current[rowIndex] = false;
              }}
              onFocus={() => {
                pausedRows.current[rowIndex] = true;
              }}
              onBlur={() => {
                pausedRows.current[rowIndex] = false;
              }}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="client-logo-track-group"
                  aria-hidden={copy === 1}
                >
                  {clients.map((client) => (
                    <div className="client-logo-item" key={client.name}>
                      {/* <span className="client-logo-monogram" aria-hidden="true">
                        {getMonogram(client)}
                      </span> */}
                      <div className="relative h-12 w-20 shrink-0 client-logo-monogram">
                        <Image
                          src={client.logo}
                          alt={`${client.name} logo`}
                          fill
                          sizes="80px"
                          className="object-contain"
                        />
                      </div>
                      <span className="min-w-0 text-sm font-semibold leading-snug text-navy">
                        {client.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
