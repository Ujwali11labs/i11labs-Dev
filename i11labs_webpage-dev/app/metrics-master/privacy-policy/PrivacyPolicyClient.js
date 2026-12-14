"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import { Lock, ChevronDown, ChevronUp, Shield } from "lucide-react";

const sections = [
  { id: 1, title: "Introduction" },
  { id: 2, title: "Information We Collect" },
  { id: 3, title: "How We Use Information" },
  { id: 4, title: "Data Security" },
  { id: 5, title: "Data Retention" },
  { id: 6, title: "Third-Party Services" },
  { id: 7, title: "Children's Privacy" },
  { id: 8, title: "Changes to This Policy" },
  { id: 9, title: "Contact" },
];

function S({ c }) {
  return <span className={styles.blue}>{c}</span>;
}
function G({ c }) {
  return <span className={styles.green}>{c}</span>;
}

const CONTENT = {
  1: (
    <p>
      i11labs (<S c='"we"' />, "us", or "our") operates{" "}
      <strong>MetricsMaster</strong>, an enterprise metrics governance platform
      deployed as a Snowflake Native App. This Privacy Policy describes how we
      handle information in connection with <S c="your" /> use of MetricsMaster.
    </p>
  ),
  2: (
    <>
      <div className={styles.card}>
        <h5>2.1 — <S c="Data" /> That Stays in <S c="Your" /> Account</h5>
        <p>
          MetricsMaster runs entirely within <S c="your" /> Snowflake account.{" "}
          <S c="Your" /> business <S c="data" />, metric definitions, SQL queries,
          and query results never leave <S c="your" /> Snowflake environment. We
          do not have access to <S c="your data" />.
        </p>
      </div>
      <div className={styles.card}>
        <h5>2.2 — Usage Telemetry</h5>
        <p>
          If <S c="you" /> choose to enable event sharing through the Snowflake
          Native App Framework, we may receive anonymized usage telemetry such as
          feature usage counts, error rates, and performance metrics. This{" "}
          <S c="data" /> does not include <S c="your" /> business <S c="data" />,
          metric definitions, or query results.
        </p>
      </div>
      <div className={styles.card}>
        <h5>2.3 — Account Information</h5>
        <p>
          When <S c="you" /> install MetricsMaster from the Snowflake Marketplace,
          Snowflake may share <S c="your" /> organization name and account
          identifier with us as part of the standard Marketplace installation
          process.
        </p>
      </div>
    </>
  ),
  3: (
    <p>
      Any telemetry <S c="data" /> we receive is used solely to improve
      MetricsMaster, diagnose issues, and understand feature adoption. We do not
      sell, rent, or share <S c="your" /> information with third parties for
      marketing purposes.
    </p>
  ),
  4: (
    <>
      <p>
        Because MetricsMaster operates entirely within <S c="your" /> Snowflake
        account, <S c="your data" /> is protected by <S c="your" /> existing
        Snowflake <G c="security" /> controls, including:
      </p>
      <ul className={styles.dotList}>
        <li>Role-based access control</li>
        <li>Row-level <G c="security" /></li>
        <li>Column masking policies</li>
        <li>Encryption at rest and in transit</li>
      </ul>
      <p>We do not store or process <S c="your data" /> on any external systems.</p>
    </>
  ),
  5: (
    <p>
      All <S c="data" /> created by MetricsMaster (metric definitions, audit
      logs, execution history) resides in <S c="your" /> Snowflake account and
      is subject to <S c="your" /> own <S c="data" /> retention policies. If{" "}
      <S c="you" /> uninstall the application, <S c="you" /> may remove these
      objects at <S c="your" /> discretion.
    </p>
  ),
  6: (
    <p>
      MetricsMaster may optionally use Snowflake Cortex AI services for the AI
      Chat feature. When enabled, <S c="your" /> metric metadata is processed by
      Snowflake Cortex within the Snowflake platform. This processing is governed
      by Snowflake's own terms of service and privacy policy.
    </p>
  ),
  7: (
    <p>
      MetricsMaster is an enterprise product intended for use by business
      professionals. We do not knowingly collect information from children under 13.
    </p>
  ),
  8: (
    <p>
      We may update this Privacy Policy from time to time. We will notify users
      of material changes by updating the effective date at the top of this
      document and, where possible, through the Snowflake Marketplace listing.
    </p>
  ),
  9: (
  <>
    <p>
      <strong>Email:</strong>{" "}
      <a href="mailto:metricsmaster@i11labs.com" className={styles.link}>
        metricsmaster@i11labs.com
      </a>
    </p>

    <p>
      <strong>Website:</strong>{" "}
      <a
        href="https://www.i11labs.com"
        className={styles.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        https://www.i11labs.com
      </a>
    </p>
  </>
  ),
};

export default function PrivacyPolicyClient() {
  const [openSections, setOpenSections] = useState(sections.map((s) => s.id));

  const toggle = (id) =>
    setOpenSections((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const handleSidebarClick = (id) => {
    if (!openSections.includes(id)) toggle(id);
    setTimeout(() => {
      document
        .getElementById(`section-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div className={styles.page}>
      {/* HEADER */}
      <div className={styles.header}>
        <span className={styles.badge}>
          <span className={styles.badgeIcon}>
            <Shield size={15} color="#2BAB6F" className={styles.shieldIcon} />
          </span>{" "}
          Privacy First
        </span>
        <h1>Privacy Policy</h1>
        <p className={styles.sub}>MetricsMaster by i11labs</p>
        <p className={styles.date}>Effective Date: March 6, 2026 · ~2 min read</p>
      </div>

      {/* HIGHLIGHT BOX */}
      <div className={styles.highlight}>
        <div className={styles.lockIcon}>
          <Lock size={22} color="#2BAB6F" className={styles.shieldIconIcon} />
        </div>
        <div>
          <h4>Your data never leaves your Snowflake account.</h4>
          <p>We do not access your business data.</p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className={styles.wrapper}>
        {/* SIDEBAR */}
        <div className={styles.sidebar}>
          <h4>SECTIONS</h4>
          <ol>
            {sections.map((s) => (
              <li key={s.id} onClick={() => handleSidebarClick(s.id)}>
                {s.title}
              </li>
            ))}
          </ol>
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          {sections.map((s) => {
            const isOpen = openSections.includes(s.id);
            return (
              <div key={s.id} id={`section-${s.id}`} className={styles.section}>
                <div
                  className={styles.sectionHeader}
                  onClick={() => toggle(s.id)}
                >
                  <h3>
                    <span className={styles.sectionNum}>{s.id}.</span> {s.title}
                  </h3>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
                <div
                  className={`${styles.sectionBody} ${
                    isOpen ? styles.open : styles.closed
                  }`}
                >
                  <div className={styles.sectionInner}>{CONTENT[s.id]}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}