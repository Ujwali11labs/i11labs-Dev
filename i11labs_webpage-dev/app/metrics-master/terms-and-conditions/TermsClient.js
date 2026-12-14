"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import { Lock, ChevronDown, ChevronUp, Shield } from "lucide-react";

const sections = [
  { id: 1, title: "Acceptance of Terms" },
  { id: 2, title: "Description of Service" },
  { id: 3, title: "Your Data" },
  { id: 4, title: "License Grant" },
  { id: 5, title: "Permitted Use" },
  { id: 6, title: "Snowflake Platform" },
  { id: 7, title: "Compute and Storage Costs" },
  { id: 8, title: "Optional AI Features" },
  { id: 9, title: "Warranty Disclaimer" },
  { id: 10, title: "Limitation of Liability" },
  { id: 11, title: "Indemnification" },
  { id: 12, title: "Termination" },
  { id: 13, title: "Changes to Terms" },
  { id: 14, title: "Governing Law" },
  { id: 15, title: "Contact" },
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
      By installing, accessing, or using <strong>MetricsMaster</strong> (the
      "Application"), a Snowflake Native App provided by i11labs ("Provider",{" "}
      <S c='"we"' />, "us"), <S c="you" /> ("Customer") agree to be bound by
      these Terms of Service. If <S c="you" /> do not agree, do not install or
      use the Application.
    </p>
  ),
  2: (
    <>
      <p>
        MetricsMaster is an enterprise metrics governance platform that runs as
        a Snowflake Native App within <S c="your" /> Snowflake account. The
        Application provides:
      </p>
      <ul className={styles.dotList}>
        <li>Metric registration</li>
        <li>Duplicate detection</li>
        <li>Approval workflows</li>
        <li>Metric catalog browser</li>
        <li>AI-powered chat (optional, requires Snowflake Cortex)</li>
        <li>Audit trail capabilities</li>
      </ul>
    </>
  ),
  3: (
    <p>
      The Application runs entirely within <S c="your" /> Snowflake account. All{" "}
      <S c="data" /> processed by the Application, including metric definitions,
      query results, audit logs, and configuration <S c="data" />, remains in{" "}
      <S c="your" /> Snowflake environment under <S c="your" /> control.{" "}
      <S c="You" /> retain all rights to <S c="your data" />. We do not access,
      collect, or store <S c="your" /> business <S c="data" />.
    </p>
  ),
  4: (
    <>
      <p>
        Subject to these Terms, we grant <S c="you" /> a limited, non-exclusive,
        non-transferable, revocable license to install and use MetricsMaster
        within <S c="your" /> Snowflake account for <S c="your" /> internal
        business purposes. This license does not include the right to:
      </p>
      <ul className={styles.dotList}>
        <li>Sublicense, sell, or distribute the Application</li>
        <li>Modify, reverse engineer, or create derivative works</li>
        <li>Remove or alter any proprietary notices</li>
        <li>Use the Application for purposes other than its intended enterprise metrics governance functions</li>
      </ul>
    </>
  ),
  5: (
    <>
      <p>
        <S c="You" /> agree to use MetricsMaster only for lawful purposes and in
        accordance with these Terms. <S c="You" /> shall not:
      </p>
      <ul className={styles.dotList}>
        <li>Use the Application in any way that violates applicable laws or regulations</li>
        <li>Attempt to gain unauthorized access to Application components or underlying code</li>
        <li>Interfere with or disrupt the Application's functionality</li>
        <li>Use the Application to process data in violation of any applicable data protection laws</li>
      </ul>
    </>
  ),
  6: (
    <p>
      MetricsMaster operates on the Snowflake platform and is subject to the
      Snowflake Marketplace Terms of Service. <S c="Your" /> use of Snowflake is
      governed by <S c="your" /> separate agreement with Snowflake. We are not
      responsible for the availability, performance, or <G c="security" /> of the
      Snowflake platform itself.
    </p>
  ),
  7: (
    <div className={styles.card}>
      <p>
        The Application runs using <S c="your" /> Snowflake compute and storage
        resources. <S c="You" /> are responsible for all Snowflake compute and
        storage costs incurred through <S c="your" /> use of MetricsMaster,
        including:
      </p>
      <ul className={styles.dotList}>
        <li>Warehouse usage for query execution</li>
        <li>Storage for metric definitions and audit logs</li>
        <li>Any Cortex AI usage if enabled</li>
      </ul>
    </div>
  ),
  8: (
    <p>
      MetricsMaster includes optional AI Chat capabilities powered by Snowflake
      Cortex. When enabled, <S c="your" /> metric metadata is processed by
      Snowflake Cortex AI services within the Snowflake platform. Use of Cortex
      AI features is subject to Snowflake's terms and may incur additional costs.
      The AI features provide assistance based on <S c="your" /> metric{" "}
      <S c="data" /> and should not be relied upon as the sole basis for business
      decisions.
    </p>
  ),
  9: (
    <div className={styles.card}>
      <p>
        THE APPLICATION IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES
        OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
        IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
        AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APPLICATION WILL BE
        UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE. WE MAKE NO WARRANTIES
        REGARDING THE ACCURACY OR RELIABILITY OF ANY RESULTS OBTAINED THROUGH THE
        APPLICATION, INCLUDING ANY AI-GENERATED CONTENT.
      </p>
    </div>
  ),
  10: (
    <div className={styles.card}>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL I11LABS BE
        LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
        DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR BUSINESS
        OPPORTUNITIES, ARISING OUT OF OR RELATED TO YOUR USE OF THE APPLICATION.
        OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE APPLICATION SHALL NOT
        EXCEED THE AMOUNTS PAID BY YOU TO US IN THE TWELVE (12) MONTHS PRECEDING
        THE CLAIM.
      </p>
    </div>
  ),
  11: (
    <p>
      <S c="You" /> agree to indemnify, defend, and hold harmless i11labs and its
      officers, directors, employees, and agents from any claims, damages,
      losses, liabilities, and expenses (including reasonable attorneys' fees)
      arising out of or related to <S c="your" /> use of the Application,{" "}
      <S c="your" /> violation of these Terms, or <S c="your" /> violation of any
      rights of a third party.
    </p>
  ),
  12: (
    <>
      <p>
        Either party may terminate these Terms at any time. <S c="You" /> may
        terminate by uninstalling the Application from <S c="your" /> Snowflake
        account. We may terminate or suspend <S c="your" /> access if{" "}
        <S c="you" /> violate these Terms. Upon termination:
      </p>
      <ul className={styles.dotList}>
        <li>Your license to use the Application ends immediately</li>
        <li><S c="Your data" /> remains in <S c="your" /> Snowflake account under <S c="your" /> control</li>
        <li><S c="You" /> may remove Application objects from <S c="your" /> account at <S c="your" /> discretion</li>
      </ul>
    </>
  ),
  13: (
    <p>
      We may modify these Terms at any time. Material changes will be
      communicated through the Snowflake Marketplace listing and by updating the
      effective date. <S c="Your" /> continued use of the Application after
      changes constitutes acceptance of the modified Terms.
    </p>
  ),
  14: (
    <p>
      These Terms shall be governed by the laws of the State of Texas.
      <br />
      Jurisdiction: Dallas County, Texas.
    </p>
  ),
  15: (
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

export default function TermsClient() {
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
          </span>
          Legal Agreement
        </span>
        <h1>Terms of Service</h1>
        <p className={styles.sub}>MetricsMaster by i11labs</p>
        <p className={styles.date}>Effective Date: March 6, 2026 · ~2 min read</p>
      </div>

      {/* HIGHLIGHT BOX */}
      <div className={styles.highlight}>
        <div className={styles.lockIcon}>
          <Lock size={22} color="#2BAB6F" className={styles.shieldIconIcon} />
        </div>
        <div>
          <h4>MetricsMaster runs inside your Snowflake account.</h4>
          <p>You control your data. You are responsible for usage and costs.</p>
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