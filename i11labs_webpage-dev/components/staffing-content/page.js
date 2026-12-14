"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Rocket,
  TrendingUp,
  Building2,
  Code,
  ArrowLeftRight,
  Target,
  BarChart3,
  ShieldCheck,
  Clock,
  UserCheck,
  Users,
  UserPlus,
  Briefcase,
  Search,
  BrainCircuit,
  Cloud,
  Database,
  LayoutPanelTop,
  Compass,
  ArrowRight,
  Linkedin,
  Lightbulb,
  Map as MapIcon,
  ClipboardCheck,
  Send,
  Handshake,
} from "lucide-react";
import styles from "./staffing.module.css";
import BookingSidebar from "../booking-sidebar/page.js";
import Priyanka from "../../public/images/our-DNA/priyanka.png";
import Richa from "../../public/images/our-DNA/richa.jpg";
import { caseStudies } from "./caseStudies";

const ICON = { size: 22, strokeWidth: 1.6 };

const partners = [
  { icon: <Rocket {...ICON} />, title: "Early-stage startups", desc: "Building teams from the ground up." },
  { icon: <TrendingUp {...ICON} />, title: "Scaling technology companies", desc: "Expanding their engineering capabilities." },
  { icon: <Building2 {...ICON} />, title: "Enterprises", desc: "Navigating specialized talent requirements and complex hiring processes." },
];

const whyTop = [
  { icon: <Code {...ICON} />, title: "We speak technology.", desc: "We work to understand what your teams are building and the capabilities they genuinely need." },
  { icon: <ArrowLeftRight {...ICON} />, title: "We’ve been on both sides of the table.", desc: "Our experience spans in-house talent acquisition and specialized staffing. We understand what hiring managers expect, what candidates value, and where traditional recruiting processes fall short." },
  { icon: <Target {...ICON} />, title: "We prioritize relevance over volume.", desc: "Your time is valuable. Our focus is on thoughtful sourcing, meaningful conversations, and carefully evaluated talent—not filling your inbox with résumés." },
];

const whyBottom = [
  { icon: <BarChart3 {...ICON} />, title: "We bring market intelligence.", desc: "When expectations, compensation, availability or skill combinations don’t align with the talent market, we bring you insights, not excuses." },
  { icon: <ShieldCheck {...ICON} />, title: "We stay invested beyond the introduction.", desc: "From the first hiring conversation through interviews, offers and onboarding, we take ownership of the details that turn a promising candidate into a successful hire." },
];

const models = [
  { icon: <Clock {...ICON} />, title: "Contract Staffing", desc: "Access specialized professionals when business priorities demand flexibility, speed or additional expertise." },
  { icon: <UserCheck {...ICON} />, title: "Contract-to-Hire", desc: "Build confidence before making a long-term commitment through a flexible, performance-driven hiring model." },
  { icon: <Users {...ICON} />, title: "Engineering Talent Pods", desc: "From your first engineering hire to an entire cross-functional team, we help you identify and assemble the talent your technology roadmap demands." },
  { icon: <UserPlus {...ICON} />, title: "Embedded Recruiting", desc: "Extend your talent acquisition team with dedicated recruiting expertise that works alongside your business." },
  { icon: <Briefcase {...ICON} />, title: "Direct Hire", desc: "Find exceptional talent for your long-term business needs." },
  { icon: <Search {...ICON} />, title: "Specialized Search", desc: "Find hard-to-reach talent for niche, business-critical and leadership positions through targeted, research-driven recruiting." },
];

const specializations = [
  { icon: <Code {...ICON} />, title: "Software Engineering", desc: "Frontend, Backend, Full Stack, Mobile, Software Architecture, Java, .NET, Python and Rust." },
  { icon: <BrainCircuit {...ICON} />, title: "AI, Machine Learning & Data", desc: "AI/ML Engineers, Data Scientists, Data Engineers, Generative AI, RAG and Agentic AI." },
  { icon: <Cloud {...ICON} />, title: "Cloud & Infrastructure", desc: "DevOps, SRE, Cloud Engineering, Platform Engineering and Infrastructure." },
  { icon: <Database {...ICON} />, title: "Data Platforms & Databases", desc: "Database Development, ETL, Snowflake, Azure Data Platforms and Data Architecture." },
  { icon: <LayoutPanelTop {...ICON} />, title: "Product, Design & Quality", desc: "Product Managers, Product Owners, UI/UX, QA Engineering and Test Automation." },
  { icon: <Compass {...ICON} />, title: "Technology Leadership", desc: "Engineering Managers, Directors of Engineering, Technical Leads and Architects." },
];

const steps = [
  { num: "01", icon: <Lightbulb {...ICON} />, title: "Understand before we search.", desc: "We learn your business, technical needs and team dynamics, identifying what drives success and what could lead to failure to proactively avoid hiring mismatches." },
  { num: "02", icon: <MapIcon {...ICON} />, title: "Map the talent market.", desc: "We identify relevant talent pools, assess candidate availability and share market insights to help you make informed hiring decisions and set realistic expectations." },
  { num: "03", icon: <ClipboardCheck {...ICON} />, title: "Evaluate beyond the résumé.", desc: "We assess skills, motivation, communication and role readiness. Our in-house technical experts conduct customized, AI-free assessments that evaluate technical depth and real-world problem-solving." },
  { num: "04", icon: <Send {...ICON} />, title: "Deliver with intention.", desc: "We present carefully selected candidates, providing meaningful insights into their capabilities, motivations and alignment with your requirements—not just forwarding résumés." },
  { num: "05", icon: <Handshake {...ICON} />, title: "Close with accountability.", desc: "We manage candidate engagement, interview feedback, offer alignment and onboarding, taking ownership of the hiring journey to support a smooth and successful transition." },
];

function SectionTitle({ label, children, dark = false }) {
  return (
    <div className={styles.titleBlock}>
      <p className={styles.label}>{label}</p>
      <h2 className={`${styles.heading} ${dark ? styles.headingLight : ""}`}>{children}</h2>
    </div>
  );
}

function InfoCard({ icon, title, desc, variant = "white" }) {
  return (
    <div className={`${styles.card} ${variant === "grey" ? styles.cardGrey : ""} h-100`}>
      <span className={styles.cardIcon}>{icon}</span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{desc}</p>
    </div>
  );
}

export default function StaffingContent() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage} aria-hidden="true" />
        <div className="container position-relative">
          <div className="row">
            <div className="col-12 col-lg-7 col-xl-6">
              <p className={styles.label}>Talent Solutions</p>
              <h1 className={styles.heroHeading}>
                Great technology starts with exceptional people.
              </h1>
              <p className={styles.heroText}>
                We help ambitious companies find the people who turn complex ideas into real-world impact.
                From critical technical hires to building entire engineering teams, we bring the expertise of
                seasoned recruiters and the mindset of a technology partner.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <button type="button" className={styles.btnPrimary} onClick={() => setIsBookingOpen(true)}>
                  Schedule a Call
                </button>
                <a href="#our-work" className={styles.btnOutline}>
                  Explore Our Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className={styles.strip}>
        <div className="container">
          <div className="row align-items-center gy-3">
            <div className="col-12 col-lg-4">
              <p className={styles.stripTitle}>
                Built on experience.<br />Driven by outcomes.
              </p>
            </div>
            <div className="col-12 col-lg-8">
              <ul className={styles.stripList}>
                <li>Seasoned recruiting professionals</li>
                <li>US &amp; India talent markets</li>
                <li>Technology-first expertise</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.section}>
        <div className="container">
          <div className="row gy-4">
            <div className="col-12 col-lg-5">
              <SectionTitle label="About Talent Solutions">
                Recruiting expertise.<br />A builder’s mindset.
              </SectionTitle>
            </div>
            <div className="col-12 col-lg-6 offset-lg-1">
              <p className={styles.bodyText}>
                We’ve worked inside growing technology companies, partnered with engineering leaders, and
                navigated challenging talent markets. We understand the pressure of an unfilled critical role,
                the cost of a wrong hire, and the difference the right person can make.
              </p>
              <p className={styles.bodyText}>
                At i11Labs, we bring that experience together with our own background in building technology
                products and engineering teams. We don’t approach hiring as a transaction. We approach it as a
                business problem worth solving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE PARTNER WITH */}
      <section className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <SectionTitle label="Who we serve">Who we partner with</SectionTitle>
          <div className="row g-4 mt-2">
            {partners.map((p) => (
              <div className="col-12 col-md-4" key={p.title}>
                <InfoCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY i11LABS */}
      <section className={styles.section}>
        <div className="container">
          <SectionTitle label="Differentiators">
            Why <span style={{ color: "#F71735" }}>i</span>11Labs?
          </SectionTitle>
          <p className={styles.subText}>Because hiring deserves more than a keyword search.</p>
          <div className="row g-4 mt-1">
            {whyTop.map((w) => (
              <div className="col-12 col-md-4" key={w.title}>
                <InfoCard {...w} variant="grey" />
              </div>
            ))}
            {whyBottom.map((w) => (
              <div className="col-12 col-md-6" key={w.title}>
                <InfoCard {...w} variant="grey" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE PARTNER */}
      <section className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <SectionTitle label="Partnership models">How We Partner</SectionTitle>
          <p className={styles.subText}>
            Every business has different hiring needs. We offer flexible recruiting solutions
            <br className="d-none d-lg-block" /> aligned with your business goals, growth stage and talent requirements.
          </p>
          <div className="row g-4 mt-1">
            {models.map((m) => (
              <div className="col-12 col-md-6 col-lg-4" key={m.title}>
                <InfoCard {...m} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATION (DARK) */}
      <section className={`${styles.section} ${styles.bgDark}`}>
        <div className="container">
          <SectionTitle label="Our specialization" dark>
            The talent behind technology
          </SectionTitle>
          <div className="row g-4 mt-2">
            {specializations.map((s) => (
              <div className="col-12 col-md-6 col-lg-4" key={s.title}>
                <div className={`${styles.darkCard} h-100`}>
                  <span className={styles.cardIcon}>{s.icon}</span>
                  <h3 className={styles.darkCardTitle}>{s.title}</h3>
                  <p className={styles.darkCardText}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className={styles.section}>
        <div className="container">
          <SectionTitle label="The Talent Framework">How we work</SectionTitle>
          <ol className={styles.steps}>
            {steps.map((s) => (
              <li className={styles.step} key={s.num}>
                <div className={styles.stepHead}>
                  <span className={styles.stepNode}>{s.num}</span>
                </div>
                <div className={styles.stepCard}>
                  <span className={styles.stepIcon}>{s.icon}</span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepText}>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OUR WORK IN ACTION */}
      <section id="our-work" className={`${styles.section} ${styles.bgGrey}`}>
        <div className="container">
          <div className="row gy-3 align-items-end">
            <div className="col-12 col-lg-4">
              <SectionTitle label="Selected work">Our Work in Action</SectionTitle>
            </div>
            <div className="col-12 col-lg-8">
              <p className={styles.workLead}>Different challenges. Tailored talent solutions.</p>
              <p className={`${styles.bodyText} mb-0`}>
                From navigating emerging talent markets and delivering under tight deadlines to building dedicated
                engineering teams and establishing in-house technology ownership, we adapt our recruiting strategy
                to what the business truly needs.
              </p>
            </div>
          </div>
          <div className="row g-4 mt-3">
            {caseStudies.map((c) => (
              <div className="col-12 col-md-6" key={c.slug}>
                <Link href={`/staffing/case-studies/${c.slug}/`} className={styles.caseCardLink}>
                <article className={styles.caseCard}>
                  <div className={`${styles.caseImage} ${styles[c.theme]}`} aria-hidden="true" />
                  <div className={styles.caseBody}>
                    <p className={styles.caseTags}>
                      {c.tags.map((t, i) => (
                        <React.Fragment key={t}>
                          {i > 0 && <span className={styles.tagSep}>|</span>}
                          {t}
                        </React.Fragment>
                      ))}
                    </p>
                    <div className={styles.caseStatRow}>
                      <span className={styles.caseStat}>{c.stats[0].value}</span>
                      <span className={styles.caseStatNote}>{c.stats[0].label}</span>
                    </div>
                    <h3 className={styles.caseTitle}>{c.title}</h3>
                    <span className={styles.textLink}>
                      Read Case Study <ArrowRight size={14} strokeWidth={2} />
                    </span>
                  </div>
                </article>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className={styles.section}>
        <div className="container">
          <SectionTitle label="Leadership">The people behind your next great hire.</SectionTitle>
          <div className="row gy-5 mt-3 justify-content-center">
            <div className="col-12 col-md-6 text-center px-lg-5">
              <div className={styles.avatarWrap}>
                <Image src={Priyanka} alt="Priyanka Agarwal" className="img-fluid" width={260} height={260} />
              </div>
              <div className="d-flex align-items-center justify-content-center gap-2 mt-3">
                <h3 className={styles.personName}>Priyanka Agarwal</h3>
                <span className={styles.linkedinBadge}><Linkedin size={13} strokeWidth={2} /></span>
              </div>
              <p className={styles.personRole}>Co-Founder and COO @<span className={styles.redI}>i</span>11Labs</p>
              <p className={styles.personBio}>
                With a strong professional services background, Priyanka has partnered with industry leaders like
                Verizon, CBRE, 7-Eleven, Marathon Petroleum, and Assurant. In her previous role, she didn’t just
                lead — she built a commercial business practice from scratch. That practice went on to generate
                $39M+ in recurring revenue, setting new benchmarks for growth. Her career reflects entrepreneurial
                grit, customer obsession, and execution at scale. At i11Labs, she drives growth strategies that
                turn partnerships into long-term success stories.
              </p>
              <Link href="/our-dna/" className={styles.textLink}>
                Read Bio <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
            <div className="col-12 col-md-6 text-center px-lg-5">
              <div className={styles.avatarWrap}>
                {/* Same frame as priyanka.png (528px artwork): photo circle + two arcs with end dots */}
                <div className={styles.avatarFrame}>
                  <svg className={styles.avatarArcs} viewBox="0 0 528 528" aria-hidden="true">
                    <path d="M253.9 71.3 A193 193 0 0 1 457 264" />
                    <path d="M369.1 425.9 A193 193 0 0 1 96.9 360.5" />
                    <circle cx="253.9" cy="71.3" r="4" />
                    <circle cx="457" cy="264" r="4" />
                    <circle cx="369.1" cy="425.9" r="4" />
                    <circle cx="96.9" cy="360.5" r="4" />
                  </svg>
                  <div className={styles.avatarCircle}>
                    <Image src={Richa} alt="Richa Mishra" className={styles.avatarPhoto} width={320} height={320} />
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-center gap-2 mt-3">
                <h3 className={styles.personName}>Richa Mishra</h3>
                <span className={styles.linkedinBadge}><Linkedin size={13} strokeWidth={2} /></span>
              </div>
              <p className={styles.personRole}>Talent Acquisition &amp; Strategy @<span className={styles.redI}>i</span>11Labs</p>
              <p className={styles.personBio}>
                With over 17 years of recruiting experience, Richa began her career in specialized staffing before
                expanding into the venture-backed startup ecosystem, partnering with companies from seed stage
                through Series B, unicorns and businesses preparing for an IPO. Her transition into in-house talent
                acquisition shaped her understanding of hiring from both sides of the table.
              </p>
              <Link href="/our-dna/" className={styles.textLink}>
                Read Bio <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container text-center">
          <h2 className={styles.ctaHeading}>Tell us what you’re building.</h2>
          <span className={styles.ctaRule} />
          <p className={styles.ctaText}>
            Whether you’re searching for one critical hire or building an entire technology team, we’d love to
            understand your challenges. No generic pitches. No unnecessary complexity. Just a meaningful
            conversation about your talent needs and how we can help.
          </p>
          <button type="button" className={styles.btnPrimary} onClick={() => setIsBookingOpen(true)}>
            Schedule a Call
          </button>
        </div>
      </section>

      <BookingSidebar isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
