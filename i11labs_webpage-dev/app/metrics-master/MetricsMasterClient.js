"use client";

import styles from "./styles.module.css";
import {
  Shield, Database, Lock, Eye, CheckCircle, Copy,
  Sparkles, FileText, Check, X, Rocket, Users, TrendingUp,
} from "lucide-react";
import { useEffect, useRef } from "react";

export default function MetricsMasterClient() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const circle1Ref = useRef(null);
  const circle2Ref = useRef(null);
  const circle3Ref = useRef(null);
  const step1Ref = useRef(null);
  const step2Ref = useRef(null);
  const step3Ref = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = () => window.innerWidth <= 992;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isMobile()) {
            startAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  function startAnimation() {
    const line = lineRef.current;
    const c1 = circle1Ref.current;
    const c2 = circle2Ref.current;
    const c3 = circle3Ref.current;
    const s1 = step1Ref.current;
    const s2 = step2Ref.current;
    const s3 = step3Ref.current;

    if (!line || !c1 || !c2 || !c3 || !s1 || !s2 || !s3) return;

    setTimeout(() => {
      line.style.transition = "height 0.6s ease";
      line.style.height = "122px";
    }, 100);

    setTimeout(() => {
      c1.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      c1.style.opacity = "1";
      c1.style.transform = "translateX(-50%) scale(1)";
    }, 700);

    setTimeout(() => {
      s1.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      s1.style.opacity = "1";
      s1.style.transform = "translateX(0)";
    }, 1000);

    setTimeout(() => {
      line.style.transition = "height 0.7s ease";
      line.style.height = "332px";
    }, 1700);

    setTimeout(() => {
      c2.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      c2.style.opacity = "1";
      c2.style.transform = "translateX(-50%) scale(1)";
    }, 2400);

    setTimeout(() => {
      s2.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      s2.style.opacity = "1";
      s2.style.transform = "translateX(0)";
    }, 2700);

    setTimeout(() => {
      line.style.transition = "height 0.7s ease";
      line.style.height = "542px";
    }, 3400);

    setTimeout(() => {
      c3.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      c3.style.opacity = "1";
      c3.style.transform = "translateX(-50%) scale(1)";
    }, 4100);

    setTimeout(() => {
      s3.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      s3.style.opacity = "1";
      s3.style.transform = "translateX(0)";
    }, 4400);

    setTimeout(() => {
      line.style.transition = "height 0.5s ease";
      line.style.height = "100%";
    }, 5000);
  }

  return (
    <>
      {/* Hero Section */}
      <div className="container-fluid p-0" data-aos="fade-up">
        <div className={styles.heroSection}>
          <h2 className={styles.heroTitle}>Metrics Master</h2>
        </div>
      </div>

      {/* Content Section */}
      <div className={`container-fluid ${styles.contentSection}`} data-aos="fade-up">
        <div className={styles.innerContainer}>
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className={styles.leftBlock}>
                <div className={styles.redLine}></div>
                <div>
                  <h2 className={styles.title}>MetricsMaster</h2>
                  <p className={styles.subtitle}>Trusted Metrics for the AI Era</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <p className={styles.description}>
                An enterprise metrics governance platform built natively on Snowflake.
                Define, manage, and securely access trusted business metrics from a single source.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Section */}
      <div className={styles.platformSection} data-aos="fade-up">
        <div className={styles.innerContainer}>
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className={styles.tag}>THE PLATFORM</p>
              <h2 className={styles.platformTitle}>Meet MetricsMaster</h2>
              <ul className={styles.list}>
                <li>MetricsMaster is a governance-first metrics platform.</li>
                <li>It helps organizations register, manage, and govern business metrics.</li>
                <li>Built directly on Snowflake. No data movement. No external compute.</li>
              </ul>
              <p className={styles.boldText}>Every metric becomes trusted, traceable, and secure.</p>
            </div>
            <div className="col-md-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className={styles.card}>
                    <Shield className={styles.icon} />
                    <h4>Governance-First</h4>
                    <p>Built for trust</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className={styles.card}>
                    <Database className={styles.icon} />
                    <h4>Snowflake Native</h4>
                    <p>Zero data movement</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className={styles.card}>
                    <Lock className={styles.icon} />
                    <h4>Enterprise Security</h4>
                    <p>Row-level control</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className={styles.card}>
                    <Eye className={styles.icon} />
                    <h4>Full Traceability</h4>
                    <p>Complete audit trail</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Section */}
      <div className={styles.archSection} data-aos="fade-up">
        <div className={styles.innerContainerArch}>
          <p className={styles.archTag}>ARCHITECTURE</p>
          <h2 className={styles.archTitle}>Platform Architecture</h2>

          <div className={`${styles.layer} ${styles.blueLayer}`} data-aos="fade-up" data-aos-delay="100">
            <span className={styles.activePill}>Presentation Layer</span>
            <span className={styles.pillBlue}>Streamlit UI</span>
            <span className={styles.pillBlue}>AI Assistants</span>
            <span className={styles.pillBlue}>Slack</span>
            <span className={styles.pillBlue}>Microsoft Teams</span>
          </div>

          <div className={`${styles.layer} ${styles.greenLayer}`} data-aos="fade-up" data-aos-delay="100">
            <span className={styles.activePillGreen}>Governance Engine</span>
            <span className={styles.pillGreen}>Rule Engine</span>
            <span className={styles.pillGreen}>Duplicate Detection</span>
            <span className={styles.pillGreen}>Approval Workflows</span>
            <span className={styles.pillGreen}>Audit Logs</span>
          </div>

          <div className={`${styles.layer} ${styles.redLayer}`} data-aos="fade-up" data-aos-delay="100">
            <span className={styles.activePillRed}>Snowflake Data Layer</span>
            <span className={styles.pillRed}>Metric Registry</span>
            <span className={styles.pillRed}>Stored Procedures</span>
            <span className={styles.pillRed}>Row-Level Security</span>
            <span className={styles.pillRed}>Column Masking</span>
          </div>

          <p className={styles.bottomText}>
            <strong>100% Snowflake native.</strong>
            <span>No ETL.</span>
            <span>No data movement.</span>
            <span>Your data stays secure.</span>
          </p>
        </div>
      </div>

      {/* Core Capabilities Section */}
      <div className={styles.capSection} data-aos="fade-up">
        <div className={styles.coreinnerContainer}>
          <h2 className={styles.capTitle}>Core Capabilities</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><Database size={18} className={styles.cardicon} /></div>
                <h4>Centralized Registry</h4>
                <p>Single source of truth with version control & lineage</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><CheckCircle size={18} className={styles.cardicon} /></div>
                <h4>Approval Workflows</h4>
                <p>Committee-based review with risk scoring</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><Copy size={18} className={styles.cardicon} /></div>
                <h4>Duplicate Detection</h4>
                <p>ML-powered similarity analysis before creation</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><Lock size={18} className={styles.cardicon} /></div>
                <h4>Enterprise Security</h4>
                <p>User-authenticated queries respect row-level security</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><Sparkles size={18} className={styles.cardicon} /></div>
                <h4>AI-Native Design</h4>
                <p>Built for Claude, Slack, and Teams integration</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.capCard}>
                <div className={styles.iconBox}><FileText size={18} className={styles.cardicon} /></div>
                <h4>Complete Audit Trail</h4>
                <p>Every execution logged with full traceability</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chaos to Clarity Section */}
      <div className={styles.claritySection} ref={sectionRef}>
        <div className={styles.clarityinnerContainer}>
          <h2 className={styles.clarityTitle}>From Chaos to Clarity</h2>
          <p className={styles.claritySub}>in Three Steps</p>

          <div className={styles.timelineWrapper}>
            <div className={styles.verticalLine} ref={lineRef}></div>

            <div
              className={`${styles.step} ${styles.left}`}
              ref={step1Ref}
              style={{ opacity: 0, transform: "translateX(-60px)" }}
            >
              <h3 className={styles.stepNumber}>01</h3>
              <h4>Centralize</h4>
              <ul>
                <li>Import from Tableau, Looker, SQL, spreadsheets</li>
                <li>Auto duplicate detection</li>
                <li>Cross-team collaboration</li>
              </ul>
            </div>

            <div
              className={styles.circle}
              ref={circle1Ref}
              style={{ top: "100px", opacity: 0, transform: "translateX(-50%) scale(0.5)" }}
            >01</div>

            <div
              className={`${styles.step} ${styles.right}`}
              ref={step2Ref}
              style={{ opacity: 0, transform: "translateX(60px)" }}
            >
              <h3 className={styles.stepNumber}>02</h3>
              <h4>Govern</h4>
              <ul>
                <li>Committee approvals</li>
                <li>Risk-based dual sign-offs</li>
                <li>Version history + rollback</li>
              </ul>
            </div>

            <div
              className={styles.circle}
              ref={circle2Ref}
              style={{ top: "310px", opacity: 0, transform: "translateX(-50%) scale(0.5)" }}
            >02</div>

            <div
              className={`${styles.step} ${styles.leftBottom}`}
              ref={step3Ref}
              style={{ opacity: 0, transform: "translateX(-60px)" }}
            >
              <h3 className={styles.stepNumber}>03</h3>
              <h4>Activate</h4>
              <ul>
                <li>Claude, Slack, Teams integration</li>
                <li>Natural language queries</li>
                <li>Audit trail + lineage</li>
              </ul>
            </div>

            <div
              className={styles.circle}
              ref={circle3Ref}
              style={{ top: "520px", opacity: 0, transform: "translateX(-50%) scale(0.5)" }}
            >03</div>
          </div>
        </div>
      </div>

      {/* Comparison Section */}
      <div className={styles.compareSection} data-aos="fade-up">
        <div className={styles.comparisoninnerContainer}>
          <p className={styles.compareTag}>COMPARISON</p>
          <h2 className={styles.compareTitle}>How MetricsMaster Compares</h2>
          <div className={styles.tableWrapper}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Traditional Semantic Layers</th>
                  <th>Legacy BI Tools</th>
                  <th className={styles.highlightCol}>MetricsMaster</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Approval Workflows</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><X className={styles.crossIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
                <tr>
                  <td>Duplicate Detection</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><X className={styles.crossIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
                <tr>
                  <td>Audit Trail</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><Check className={styles.checkIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
                <tr>
                  <td>AI-Native Design</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><X className={styles.crossIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
                <tr>
                  <td>User-Level Security</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><Check className={styles.checkIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
                <tr>
                  <td>Natural Language Queries</td>
                  <td><X className={styles.crossIcon} /></td>
                  <td><X className={styles.crossIcon} /></td>
                  <td className={styles.highlightCol}><Check className={styles.checkIcon} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className={styles.timelineSection} data-aos="fade-up">
        <div className={styles.timelineinnerContainer}>
          <p className={styles.timelineTag}>TIMELINE</p>
          <h2 className={styles.timelineTitle}>Deploy in 90 Days</h2>
          <div className="row g-3">
            <div className="col-md-4">
              <div className={styles.timelineCard}>
                <div className={styles.phaseHeader}>
                  <div className={styles.iconBox}><Rocket size={16} className={styles.timeicon} /></div>
                  <div>
                    <p className={styles.phase}>PHASE 1</p>
                    <span className={styles.duration}>6 weeks</span>
                  </div>
                </div>
                <h4>Pilot</h4>
                <ul>
                  <li>Start with a small team</li>
                  <li>20–30 critical metrics</li>
                  <li>Deploy AI integrations</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.timelineCard}>
                <div className={styles.phaseHeader}>
                  <div className={styles.iconBox}><Users size={16} className={styles.timeicon} /></div>
                  <div>
                    <p className={styles.phase}>PHASE 2</p>
                    <span className={styles.duration}>6 weeks</span>
                  </div>
                </div>
                <h4>Expand</h4>
                <ul>
                  <li>Roll out to departments</li>
                  <li>Remove duplicate metrics</li>
                  <li>Standardize definitions</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className={styles.timelineCard}>
                <div className={styles.phaseHeader}>
                  <div className={styles.iconBox}><TrendingUp size={16} className={styles.timeicon} /></div>
                  <div>
                    <p className={styles.phase}>PHASE 3</p>
                    <span className={styles.duration}>Ongoing</span>
                  </div>
                </div>
                <h4>Optimize</h4>
                <ul>
                  <li>Add compliance templates</li>
                  <li>Scale to thousands of users</li>
                  <li>Continuous improvement</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={styles.ctaSection} data-aos="fade-up">
        <div className={styles.innerContainer}>
          <h2 className={styles.ctaTitle}>Ready to End Metric Chaos?</h2>
          <p className={styles.ctaSubtitle}>
            MetricsMaster helps organizations build trusted metrics for the AI era.
            Start with a pilot and see results quickly.
          </p>
          <p className={styles.ctaButton}>START YOUR PILOT</p>
        </div>
      </div>
    </>
  );
}