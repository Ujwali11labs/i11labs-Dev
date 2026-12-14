"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./caseStudy.module.css";
import BookingSidebar from "../booking-sidebar/page.js";
import { getCaseStudy, SECTION_TITLES } from "../staffing-content/caseStudies";

export default function CaseStudyContent({ slug }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const study = getCaseStudy(slug);
  if (!study) return null;

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={`${styles.hero} ${styles[study.theme]}`}>
        <div className="container position-relative">
          <Link href="/staffing/#our-work" className={styles.backLink}>
            Back to Our Work <ArrowRight size={15} strokeWidth={2} />
          </Link>
          <p className={styles.caseNumber}>Case Study <span className={styles.num}>{study.number}</span></p>
          <p className={styles.tags}>
            {study.tags.map((t, i) => (
              <React.Fragment key={t}>
                {i > 0 && <span className={styles.tagSep}>|</span>}
                {t}
              </React.Fragment>
            ))}
          </p>
          <h1 className={styles.heroHeading}>{study.title}</h1>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.stats}>
        <div className="container">
          <div className="row g-0">
            {study.stats.map((s, i) => (
              <div className={`col-12 col-md-4 ${styles.statCol}`} key={s.label}>
                <p className={`${styles.statValue} ${i === 0 ? styles.statValueRed : ""}`}>{s.value}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className={styles.story}>
        <div className="container">
          {SECTION_TITLES.map((title, i) => (
            <div className={`row gx-0 gy-3 ${styles.storyRow}`} key={title}>
              <div className="col-12 col-lg-4 pe-lg-4">
                <h2 className={styles.storyTitle}>
                  <sup className={styles.storyNum}>0{i + 1}</sup>
                  {title}
                </h2>
              </div>
              <div className="col-12 col-lg-8 ps-lg-2">
                {study.sections[i].map((para) => (
                  <p className={styles.storyText} key={para.slice(0, 24)}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
          <h2 className={styles.ctaHeading}>Facing a similar hiring challenge?</h2>
          <button type="button" className={styles.btnPrimary} onClick={() => setIsBookingOpen(true)}>
            Schedule a Call
          </button>
        </div>
      </section>

      <BookingSidebar isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
