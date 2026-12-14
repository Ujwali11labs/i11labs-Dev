"use client";
import { useState } from "react";
import Image from "next/image"
import Link from "next/link"
import styles from "./styles.module.css"
import integrate from "../../public/images/AI/unsplash.png"
import {
  Check,
  Plus,
  LayoutGrid,
  Ban,
  QrCode,
  User,
  Clock,
  CircleAlert,
  TrendingUp,
  RefreshCw,
  Cloud,
  Share2,
  BarChart2,
  CheckCircle,
  PlusCircle,
} from "lucide-react"

export default function Aritificial() {
  const [show, setShow] = useState(1);

  const Service = [
    {
      img: "/images/AI/1.png",
      title: "Strategic Assessment",
      para: "We initiate by aligning with your business goals, evaluating your data ecosystem, infrastructure readiness, and risk factors. This phase sets the foundation for a tailored strategy that aligns with your unique objectives and constraints.",
    },
    {
      img: "/images/AI/2.png",
      title: "Transforming Potential into Reality",
      para: "Our comprehensive approach empowers your enterprise to leverage the transformative power of generative AI responsibly and effectively. By partnering with i11Labs, you gain access to cutting-edge AI strategies that are ethical, sustainable, and perfectly aligned with your business objectives.",
    },
    {
      img: "/images/AI/3.png",
      title: "Enablement Strategy Components",
      para: "",
    },
  ]

  const beforeItems = [
    "Email backlog",
    "Repetitive tasks",
    "Ticket overload",
    "Missing details",
    "Manual escalations",
  ];

  const afterItems = [
    "Context understood",
    "Workflows orchestrated",
    "Tickets auto-created",
    "Issues self-healed",
    "Insights captured",
  ];

  const traditionalItems = [
    "Manual ticket creation",
    "Repetitive communication",
    "Missing details",
    "Long turnaround",
    "Reactive systems",
    "Stressful escalations",
  ];

  const aiPoweredItems = [
    "Autonomous workflows",
    "Intelligent routing",
    "Predictive operations",
    "Self-healing systems",
    "Context-aware automation",
    "Operational clarity",
  ];

  const capabilities = [
    {
      label: "AI INTEGRATION & DEVELOPMENT",
      title: "Agentic Workflow Automation",
      tags: ["Enterprise-grade", "End-to-end"],
      quote: "Reduce operational turnaround from hours to seconds.",
      features: [
        {
          Icon: Plus,
          title: "Request Understanding",
          desc: "AI agents parse complex requests, extract intent, and understand operational context automatically.",
        },
        {
          Icon: LayoutGrid,
          title: "Workflow Generation",
          desc: "Automatically generate, assign, and execute workflows without any manual configuration required.",
        },
        {
          Icon: Ban,
          title: "Ticket Automation",
          desc: "Create, enrich, and resolve tickets end-to-end — eliminating repetitive operational overhead entirely.",
        },
      ],
    },
    {
      label: "AI INTEGRATION & DEVELOPMENT",
      title: "Scan & Go AI Support",
      tags: ["Zero-friction UX", "QR-powered"],
      quote: "Support becomes effortless and intuitive.",
      features: [
        {
          Icon: QrCode,
          title: "Instant QR Access",
          desc: "Users scan a code, describe their issue, and AI immediately begins resolving — no forms, no queues.",
        },
        {
          Icon: User,
          title: "Contextual Resolution",
          desc: "AI understands the user's environment, history, and issue type — providing targeted, accurate guidance.",
        },
        {
          Icon: Clock,
          title: "Intelligent Escalation",
          desc: "When human expertise is needed, AI escalates with full context — no repetition, no lost details.",
        },
      ],
    },
    {
      label: "AI INTEGRATION & DEVELOPMENT",
      title: "AIOps & Self-Healing Infrastructure",
      tags: ["Proactive operations", "Autonomous remediation"],
      quote: "Reduce downtime and operational stress.",
      features: [
        {
          Icon: TrendingUp,
          title: "Anomaly Detection",
          desc: "Continuous monitoring identifies deviations before they escalate into incidents or outages.",
        },
        {
          Icon: CircleAlert,
          title: "Root Cause Analysis",
          desc: "AI instantly identifies the source of issues across complex, distributed infrastructure environments.",
        },
        {
          Icon: RefreshCw,
          title: "Auto-Remediation",
          desc: "Systems restore themselves automatically — reducing MTTR and eliminating 3am incident calls.",
        },
      ],
    },
    {
      label: "AI INTEGRATION & DEVELOPMENT",
      title: "CloudOps Intelligence Layer",
      tags: ["Multi-cloud", "Unified visibility"],
      quote: "Improve visibility, optimization, and operational confidence.",
      features: [
        {
          Icon: Cloud,
          title: "Unified Cloud View",
          desc: "Single intelligence layer across AWS, Azure, and GCP — logs, metrics, and events in one place.",
        },
        {
          Icon: Share2,
          title: "Cost Optimization",
          desc: "AI continuously identifies waste, right-sizes resources, and surfaces actionable savings opportunities.",
        },
        {
          Icon: BarChart2,
          title: "Predictive Insights",
          desc: "Forecast capacity needs, performance degradation, and cost trends before they become problems.",
        },
      ],
    },
  ];

  const faqs = [
    {
      id: "One",
      head: "Strategic Use Case Identification",
      cont1: "Perform a systematic evaluation of potential use cases, considering factors like complexity, data governance, and expected ROI.  ",
      cont2: "Focus on aligning initiatives with revenue enhancement, operational efficiency, and natural adoption within your organizational capabilities.",
    },
    {
      id: "Three",
      head: "Data Optimization",
      cont1: "Assess and enhance your data's readiness, focusing on diversity, relevance, and privacy considerations.  ",
      cont2: "Utilize advanced techniques for data enrichment, ensuring your AI models are fed with quality inputs. ",
    },
    {
      id: "Four",
      head: "Seamless Technical Integration",
      cont1:"Guarantee interoperability with your current systems, tailored for optimal performance and scalability. ",
      cont2: "Design solutions mindful of global and regional operational requirements. ",
    },
    {
      id: "Five",
      head: "Ethical AI Framework",
      cont1: "Establish comprehensive protocols for data privacy, security, and ethical AI use, mitigating risks associated with bias and compliance. ",
      cont2: "Ensure alignment with both industry norms and your core values. ",
    },
    {
      id: "Six",
      head: "Iterative Enhancement and Monitoring",
      cont1: "Engage in continuous evaluation and refinement of AI models to keep pace with the evolving AI landscape.  ",
      cont2: "Implement performance tracking mechanisms for sustained excellence and adaptability. ",
    },
  ];


  const operationalSteps = [
  {
    step: "STEP 01",
    title: "Email Received",
    desc: "User sends an unstructured request — no forms, no templates required.",
    highlight: false,
  },
  {
    step: "STEP 02",
    title: "AI Understands Context",
    desc: "Natural language processing extracts intent, priority, and operational context instantly.plates required.",
    highlight: false,
  },
  {
    step: "STEP 03",
    title: "Missing Information Generated",
    desc: "AI proactively gathers any missing details — no back-and-forth communication needed.",
    highlight: false,
  },
  {
    step: "STEP 04",
    title: "Ticket Created & Assigned",
    desc: "Enriched ticket automatically routed to the right team with full context attached.",
    highlight: true,
  },
  {
    step: "STEP 05",
    title: "Issue Diagnosed",
    desc: "AI performs root cause analysis across connected systems and infrastructure logs.",
    highlight: false,
  },
  {
    step: "STEP 06",
    title: "Resolution Automated",
    desc: "Remediation executed autonomously. Stakeholders notified. Zero manual effort required.",
    highlight: false,
  },
  {
    step: "STEP 07",
    title: "Insights Captured",
    desc: "Every resolution feeds the intelligence layer — operations get smarter with each cycle.",
    highlight: false,
  },
];


const operationalOutcomes = [
  { label: "Turnaround Time",        value: "Hours → Seconds"  },
  { label: "Missing Details",        value: "Zero"             },
  { label: "Intelligent Escalation", value: "Contextual"       },
  { label: "Operational Transparency",value: "Full Visibility" },
  { label: "Manual Effort Reduction",value: "Up to 80%"        },
  { label: "System Learning",        value: "Continuous"       },
  { label: "Resolution Accuracy",    value: "Improves Daily"   },
];

const connectedSystems = [
  "CloudOps",
  "ITSM",
  "Monitoring",
  "Enterprise apps",
  "Infrastructure",
  "Logs",
  "Support systems",
  "Workflows",
];

const outputItems = [
  "Automation",
  "Predictions",
  "Insights",
  "Remediation",
  "Orchestration",
  "Optimization",
];

const operationalImpact = [
  { label: "Faster operations",       value: "Seconds, not hours"   },
  { label: "Reduced manual effort",   value: "80%+"                 },
  { label: "Intelligent visibility",  value: "End-to-end"           },
  { label: "Reliable infrastructure", value: "Self-healing"         },
  { label: "Better employee experience", value: "Calmer workdays"   },
  { label: "Predictive operations",   value: "Always one step ahead"},
];

  const handleClick = (id) => {
    setShow((prev) => (prev === id ? 0 : id));
  };

  return (
    <>
      {/* carousel */}
      <div className='container-fluid'>
        <div className='row'>
          <div className='col p-0' data-aos="fade-up">
            <div className="bg-ai d-none d-sm-block">
              <h1 className={`${styles.banner_text} mt-5`}>AI Integration &amp; Operational Intelligence</h1>
            </div>
            <div className="bg-ai-mb d-block d-sm-none">
              <h1 className={`${styles.banner_text} mt-5`}>AI Integration &amp; Operational Intelligence</h1>
            </div>
          </div>
        </div>
      </div>

      {/* ── AI Removes Operational Friction section ── */}
      <div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7" }}>
        <div className="container pt-md-5 pt-3 pb-md-5 pb-4 mx-auto" data-aos="fade-up">
          <div className="row mb-md-5 mb-4" data-aos="fade-up">
            <div className="col-12 col-md-6 py-2">
              <div className={`${styles.vr}`}>
                <h2 className={`${styles.heading} ps-4 mb-0`}>AI That Removes</h2>
                <h2 className={`${styles.heading} ps-4`}>Operational Friction.</h2>
              </div>
            </div>
            <div className="col-12 col-md-6 py-2 d-flex align-items-center">
              <p className={`${styles.para2} pt-md-4 pt-2 mb-0`}>
                Transform repetitive workflows, operational bottlenecks, and infrastructure
                complexity into seamless AI-powered experiences — built around people,
                not systems.
              </p>
            </div>
          </div>
          <div className={styles.beforeAfterWrapper} >

  {/* BEFORE */}
  <div className={styles.beforeCol} data-aos="fade-up">
    <p className={`${styles.colLabel} mb-3`}>BEFORE</p>

    <div className="d-flex flex-column gap-2">
      {beforeItems.map((item, index) => (
        <div key={index} className={styles.beforeItem}>
          <span className={styles.beforeDot}></span>
          <span className={styles.beforeText}>{item}</span>
        </div>
      ))}
    </div>
  </div>

  {/* CENTER ARROW */}
  <div className={styles.arrowCol} data-aos="fade-up">
    <div className={styles.dashedArrow}>
      <span className={styles.dashedLine}></span>
      <span className={styles.arrowHead}>&#8250;</span>
    </div>
  </div>

  {/* AFTER */}
  <div className={styles.afterCol} data-aos="fade-up">
    <p className={`${styles.colLabel} mb-3`}>AFTER</p>

    <div className="d-flex flex-column gap-2">
      {afterItems.map((item, index) => (
        <div key={index} className={styles.afterItem}>
          <span className={`${styles.aiCheckIcon}`}>
                      <Check size={13} strokeWidth={3} color="#006836" />
                    </span>
          <span className={styles.afterText}>{item}</span>
        </div>
      ))}
    </div>
  </div>

</div>
        </div>
      </div>

      {/* ── The Shift section ── */}
      <div className="container-fluid px-3" style={{ backgroundColor: "#ffffff" }}>
        <div className="container pt-md-5 pt-4 pb-md-5 pb-4 mx-auto">
          <div className="row mb-md-4 mb-4 align-items-start" data-aos="fade-up">
            <div className="col-12 col-md-4 py-2">
              <div className={`${styles.vr}`}>
                <h2 className={`${styles.heading} ps-4 mb-0`}>The</h2>
                <h2 className={`${styles.heading} ps-4`}>Shift</h2>
              </div>
            </div>
            <div className="col-12 col-md-8 py-2 d-flex align-items-center justify-content-md-end">
              <p className={`${styles.shiftTagline} mb-0`}>
                Enterprise operations shouldn&apos;t feel exhausting.
              </p>
            </div>
          </div>
          <div className="row" data-aos="fade-up">
            <div className="col-12 col-md-6 pe-md-3 mb-5 mb-md-0">
              <p className={`${styles.shiftColLabel} mb-2`}>TRADITIONAL OPERATIONS</p>
              <h3 className={`${styles.shiftColHeading} mb-2`}>
                Operations depend on constant human intervention.
              </h3>
              <p className={`${styles.shiftColSubtext} mb-4`}>
                A patchwork of inboxes, queues, and escalations.
              </p>
              <div className="d-flex flex-column gap-2">
                {traditionalItems.map((item, index) => (
                  <div key={index} className={`${styles.traditionalItem}`}>
                    <span className={`${styles.traditionalDot}`}></span>
                    <span className={`${styles.shiftItemText}`}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-md-6 ps-md-4">
              <p className={`${styles.shiftColLabel} mb-2`}>AI-POWERED OPERATIONS</p>
              <h3 className={`${styles.shiftColHeading} mb-2`}>
                Operations flow intelligently with minimal friction.
              </h3>
              <p className={`${styles.shiftColSubtext} mb-4`}>
                A single intelligent layer across your stack.
              </p>
              <div className="d-flex flex-column gap-2">
                {aiPoweredItems.map((item, index) => (
                  <div key={index} className={`${styles.aiItem}`}>
                    <span className={`${styles.aiCheckIcon}`}>
                      <Check size={13} strokeWidth={3} color="#006836" />
                    </span>
                    <span className={`${styles.shiftItemText}`}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7" }}>
        <div className="container pt-md-5 pt-2 mx-auto" data-aos="fade-up">
          <div className="row">
            <div className="col-12 col-md-6 py-2 ">
              <div className={`${styles.vr}`}>
                <h2 className={`${styles.heading} ps-4 mb-0`}>Overview On</h2>
                <h2 className={`${styles.heading} ps-4`}>Generative AI</h2>
              </div>
            </div>
            <div className="col-12 col-md-6 py-2">
              <p className={`${styles.para} pt-md-4 pt-2`}>
                Architecting Your Enterprise's Path to Responsible Generative AI Innovation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Integrate image + text */}
      <div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7" }}>
        <div className="container py-md-5 py-2 mx-auto" data-aos="fade-up">
          <div className="row">
            <div className="col-12 col-md-6 py-2 ">
              <div>
                <Image src={integrate} alt="AI integration and integration" title="AI integration and integration" className="img-fluid" />
              </div>
            </div>
            <div className="col-12 col-md-6 py-2 pt-md-3 pt-2 pt-lg-0">
              <p className={`${styles.para2} `}>
                In an era where generative AI is redefining the boundaries of innovation, enterprises stand at the cusp of transformation. This revolution offers
                unprecedented opportunities to enhance customer engagement, streamline operations, and foster innovation. Yet,
                navigating this frontier demands more than technology; it requires a mindful strategy that aligns with ethical
                standards, privacy, and governance.
              </p>
              <p className={`${styles.para2} pt-md-4 pt-2`}>
                At  <span style={{ color: "#F71735" }}>i</span>11Labs, we specialize in guiding organizations through the intricacies of
                generative AI adoption, ensuring a seamless, ethical, and strategic integration. Our Generative AI Technology
                Enablement services are meticulously designed to mesh with your existing frameworks while championing the highest
                ethics and privacy standards.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Approach */}
      <div className="container-fluid px-3">
        <div className="container pt-lg-5 pt-2 mx-auto" data-aos="fade-up">
          <div className="row">
            <div className="col-12 col-md-4 pt-3 pt-md-5">
              <div className={`${styles.vr}`}>
                <h2 className={`${styles.heading} ps-4 mb-0`}>Our</h2>
                <h2 className={`${styles.heading} ps-4`}>Approach</h2>
              </div>
            </div>
            <div className="col-12 col-lg-8 px-3 pt-3 pt-md-5 pb-5">
              {Service.map((item, index) => (
                <div className="mt-3 mt-md-5" key={index}>
                  <Image src={item.img} alt="our approach" title="our approach" width={96} height={96} />
                  <p className={`${styles.para} pt-2`}>{item.title}</p>
                  <p className={`${styles.para2}`}>{item.para}</p>
                  <hr className="mt-3" style={{ opacity: "1", color: "#C1D1E0" }} />
                </div>
              ))}

              <div className="accordion">
                {faqs?.map((item) => (
                  <div className={`${styles.accitem}`} key={item.id}>
                    <div className="accordion-header px-0" id={item.id}>
                      <button
                        className={`${styles.accbutton} accordion-button ${show === item.id ? "" : "collapsed"}`}
                        type="button"
                        onClick={() => handleClick(item.id)}
                      >
                        <h2 className={`${styles.msg}`}>{item.head}</h2>
                      </button>
                    </div>
                    <div
                      id={`collapse${item.id}`}
                      className={`accordion-collapse collapse ${show === item.id ? "show" : ""}`}
                      aria-labelledby={item.id}
                      data-bs-parent="#accordionExample"
                    >
                      <ul>
                        <li className={`${styles.para2} accordion-body`}>{item.cont1}</li>
                        <li className={`${styles.para2} accordion-body`}>{item.cont2}</li>
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── AI Capabilities Section ── */}
      <div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7" }}>
        <div className="container pt-md-5 pt-4 pb-md-5 pb-4 mx-auto" data-aos="fade-up">

          {/* Section heading */}
          <div className="row mb-md-5 mb-4">
            <div className="col-12">
              <div className={`${styles.vr}`}>
                <h2 className={`${styles.heading} ps-4 mb-0`}>AI Capabilities Designed Around</h2>
                <h2 className={`${styles.heading} ps-4`}>Human Experience</h2>
              </div>
            </div>
          </div>

          {/* Capability cards */}
          <div className="d-flex flex-column gap-4">
            {capabilities.map((cap, idx) => (
              <div key={idx} className={`${styles.capCard}`}>
                <div className="row g-0">

                  {/* Left info panel */}
                  <div className="col-12 col-md-3 col-lg-3">
                    <div className={`${styles.capLeft}`}>
                      <p className={`${styles.capLabel} mb-1`}>{cap.label}</p>
                      <p className={`${styles.capTitle} mb-3`}>{cap.title}</p>
                      <div className="d-flex flex-column gap-2 mb-3">
                        <div className={`${styles.capTag}`}>
                          <CheckCircle size={14} color="#111111B2" strokeWidth={2} />
                          <span className={`${styles.capTagText}`}>{cap.tags[0]}</span>
                        </div>
                        <div className={`${styles.capTag}`}>
                          <PlusCircle size={14} color="#111111B2" strokeWidth={2} />
                          <span className={`${styles.capTagText}`}>{cap.tags[1]}</span>
                        </div>
                      </div>
                      <p className={`${styles.capQuote}`}>&ldquo;{cap.quote}&rdquo;</p>
                    </div>
                  </div>

                  {/* Right features */}
                  <div className="col-12 col-md">
                    <div className={`${styles.capRight}`}>
                      <div className="row g-4">
                        {cap.features.map((feat, fIdx) => (
                          <div key={fIdx} className="col-12 col-sm-4">
                            <div className={`${styles.capIconWrap}`}>
                              <feat.Icon size={18} color="#F71735" strokeWidth={3} />
                            </div>
                            <p className={`${styles.capFeatTitle} mt-3 mb-2`}>{feat.title}</p>
                            <p className={`${styles.capFeatDesc}`}>{feat.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
      {/* ── END: AI Capabilities Section ── */}


      {/* ── From Operational Chaos to Autonomous Execution ── */}
<div className="container-fluid px-3" style={{ backgroundColor: "#ffffff" }}>
  <div className="container pt-md-5 pt-4 pb-md-5 pb-4 mx-auto" data-aos="fade-up">

    {/* Section heading */}
    <div className="row mb-md-5 mb-4">
      <div className="col-12 col-md-7">
        <div className={`${styles.vr}`}>
          <h2 className={`${styles.heading} ps-4 mb-0`}>From Operational Chaos to</h2>
          <h2 className={`${styles.heading} ps-4`}>Autonomous Execution</h2>
        </div>
      </div>
    </div>

    {/* Two columns */}
    <div className="row">

      {/* Left: timeline */}
      <div className="col-12 col-md-6 pe-md-4">
        <div className={`${styles.timelineWrapper}`}>
          {operationalSteps.map((step, idx) => (
            <div key={idx} className={`${styles.timelineItem}`}>
              <div className={`${styles.timelineLeft}`}>
                <span className={`${styles.timelineDot}`}></span>
                {idx < operationalSteps.length - 1 && (
                  <span className={`${styles.timelineLine}`}></span>
                )}
              </div>
              <div className={`${styles.timelineContent}`}>
                <p className={`${styles.stepLabel}`}>{step.step}</p>
                <p className={`${styles.stepTitle} ${step.highlight ? styles.stepTitleRed : ""}`}>
                  {step.title}
                </p>
                <p className={`${styles.stepDesc}`}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: outcomes */}
      <div className="col-12 col-md-6 ps-md-4 mt-5 mt-md-0">
        <p className={`${styles.outcomesLabel} mb-4`}>LIVE OPERATIONAL OUTCOMES</p>
        <div className="d-flex flex-column gap-2">
          {operationalOutcomes.map((outcome, idx) => (
            <div key={idx} className={`${styles.outcomeRow}`}>
              <span className={`${styles.outcomeSquare}`}></span>
              <span className={`${styles.outcomeText}`}>{outcome.label}</span>
              <span className={`${styles.outcomeValue}`}>{outcome.value}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
</div>
{/* ── END: From Operational Chaos to Autonomous Execution ── */}


{/* ── One Intelligent Layer Section ── */}
<div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7" }}>
  <div className="container pt-md-5 pt-4 pb-md-5 pb-4 mx-auto" data-aos="fade-up">

    {/* Section heading row */}
    <div className="row mb-md-5 mb-4 align-items-start">
      <div className="col-12 col-md-6 py-2">
        <div className={`${styles.vr}`}>
          <h2 className={`${styles.heading} ps-4 mb-0`}>One intelligent layer across</h2>
          <h2 className={`${styles.heading} ps-4`}>enterprise operations.</h2>
        </div>
      </div>
      <div className="col-12 col-md-6 py-2 d-flex align-items-center">
        <p className={`${styles.intelligentSubtext} mb-0`}>
          Connected to the systems you already use — quietly orchestrating
          outcomes across them.
        </p>
      </div>
    </div>

    {/* Main card */}
    <div className={`${styles.intelligentCard}`}>
      <div className="row g-0 align-items-center">

        {/* Left: Connected Systems */}
        <div className="col-12 col-md-4">
          <div className={`${styles.intelligentPanel}`}>
            <p className={`${styles.intelligentPanelLabel} mb-4`}>CONNECTED SYSTEMS</p>
            <div className="d-flex flex-column gap-2">
              {connectedSystems.map((item, idx) => (
                <div key={idx} className={`${styles.connectedRow}`}>
                  <span className={`${styles.connectedText}`}>{item}</span>
                  <span className={`${styles.connectedDot}`}></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Concentric circles diagram */}
        {/* Center: Circle UI */}
<div className="col-12 col-md-4 d-flex justify-content-center align-items-center py-4 py-md-0">
  <div className={styles.coreWrapper}>

    {/* OUTER */}
    <div className={styles.outerCircle}>

      {/* MIDDLE */}
      <div className={styles.middleCircle}>

        {/* INNER */}
        <div className={styles.innerCircle}>

          <div className={styles.coreContent}>
            <p className={styles.coreLabel}>CORE</p>

            <p className={styles.coreTitle}>
              Operational
              <br />
              Intelligence Engine
            </p>

            <div className={styles.coreLearning}>
              <span className={styles.coreLearningDot}></span>

              <span className={styles.coreLearningText}>
                Continuously learning
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</div>

        {/* Right: Outputs */}
        <div className="col-12 col-md-4">
          <div className={`${styles.intelligentPanel} ${styles.intelligentPanelRight}`}>
            <p className={`${styles.intelligentPanelLabel} mb-4`}>OUTPUTS</p>
            <div className="d-flex flex-column gap-2">
              {outputItems.map((item, idx) => (
                <div key={idx} className={`${styles.outputRow}`}>
                  <span className={`${styles.outputText}`}>{item}</span>
                  <span className={`${styles.outputArrow}`}>&#8594;</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>
{/* ── END: One Intelligent Layer Section ── */}

{/* ── Measurable Operational Impact ── */}
<div className="container-fluid px-3" style={{ backgroundColor: "#ffffff" }}>
  <div className="container pt-md-5 pt-4 pb-md-5 pb-4 mx-auto" data-aos="fade-up">

    {/* Heading */}
    <div className="row mb-md-5 mb-4">
      <div className="col-12 col-md-6">
        <div className={`${styles.vr}`}>
          <h2 className={`${styles.heading} ps-4 mb-0`}>Measurable Operational</h2>
          <h2 className={`${styles.heading} ps-4`}>Impact</h2>
        </div>
      </div>
    </div>

    {/* 3×2 grid */}
    <div className="row g-3">
      {operationalImpact.map((item, idx) => (
        <div key={idx} className="col-12 col-sm-6 col-md-4">
          <div className={`${styles.impactCard}`}>
            <p className={`${styles.impactLabel}`}>{item.label}</p>
            <p className={`${styles.impactValue}`}>{item.value}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>
{/* ── END: Measurable Operational Impact ── */}



{/* ── Philosophy / Technology Should Reduce Complexity ── */}
<div className="container-fluid px-3" style={{ backgroundColor: "#F0F4F7", marginBottom: "62px" }}>
  <div className="container pt-md-5 pt-4 pb-md-4 pb-3 mx-auto" data-aos="fade-up">

    {/* Image with text overlay */}
    <div className={`${styles.philosophyWrapper}`}>
      <div className={`${styles.philosophyOverlay}`}>
        <h2 className={`${styles.philosophyHeading}`}>
          Technology Should Reduce Complexity<br />— Not Create It
        </h2>
        <p className={`${styles.philosophyPara}`}>
          At <strong><span style={{ color: "#F71735" }}>i</span>11Labs</strong>, we believe AI should quietly simplify operations, empower teams,
          and remove friction from everyday workflows.
        </p>
      </div>
    </div>

    {/* Tagline row */}
    <div className={`${styles.philosophyTaglineRow} mt-md-4 mt-3`}>
      <span className={`${styles.philosophyArrow}`}>&#8594;</span>
      <p className={`${styles.philosophyTagline} mb-0`}>
        At <strong><span style={{ color: "#F71735" }}>i</span>11Labs</strong>, We Take Complete Accountability and Execute Without Compromising Quality, Innovation and Creativity
      </p>
    </div>

  </div>
</div>
{/* ── END: Philosophy Section ── */}

      {/* Let's Connect section */}
      <div className={`${styles.connect} container-fluid px-3 py-md-5 py-4 mb-5`} >
        <div className="container" data-aos="fade-up">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 pt-2 text-center">
              <h2 className={`${styles.para}`}>Embark on a journey of innovation and responsibility with <span style={{ color: "#F71735" }}>i</span>11Labs.</h2>
            </div>
          </div>
          <div className="row justify-content-center pb-3">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <p className={`${styles.para2} py-3`}>
                Contact us today to explore how we can tailor our Generative AI Technology Enablement services to your enterprise's unique pathway towards AI-driven transformation.
              </p>
              <div data-bs-dismiss="offcanvas">
                <Link href="/contact/">
                  <button className={`${styles.commonbtn}`} type="submit">Let&apos;s Connect</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}