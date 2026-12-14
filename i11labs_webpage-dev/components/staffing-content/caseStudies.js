// Shared data for the "Our Work in Action" cards on /staffing
// and the case study detail pages at /staffing/case-studies/[slug].
// The first stat of each study is the one shown on its card.

export const SECTION_TITLES = [
  "The Business Challenge",
  "The Recruiting Complexity",
  "Our Approach",
  "The Outcome",
];

export const caseStudies = [
  {
    slug: "emerging-engineering-discipline",
    number: "01",
    theme: "navy",
    tags: ["Specialized Search", "Insurance Technology", "US"],
    title: "Finding exceptional talent in an emerging engineering discipline.",
    stats: [
      { value: "50 days", label: "From search to onboarding" },
      { value: "10+ years", label: "Target experience level" },
      { value: "1", label: "Critical hire delivered" },
    ],
    sections: [
      [
        "An insurance technology organization needed a senior Forward Deployed Engineer capable of bridging customer needs with hands-on engineering execution.",
        "With Forward Deployed Engineering emerging as a specialized discipline, the available talent pool was limited. The requirement demanded a rare combination of customer-facing capabilities, technical depth, end-to-end development and deployment experience.",
      ],
      [
        "Candidates with strong engineering backgrounds often lacked customer-facing experience, while those with strong consultative skills did not always possess the required hands-on development expertise.",
        "Finding senior professionals who remained actively involved in end-to-end engineering further narrowed the talent pool.",
      ],
      [
        "We invested time in understanding the responsibilities behind the job title, identifying the balance between customer engagement and technical execution.",
        "Rather than limiting our search to existing Forward Deployed Engineers, we reverse-engineered the requirement, mapped transferable capabilities and evaluated talent across adjacent engineering disciplines.",
      ],
      [
        "Successfully identified, hired and onboarded a senior Forward Deployed Engineer within approximately 50 days, despite a limited and highly specialized talent pool.",
      ],
    ],
  },
  {
    slug: "specialized-engineering-talent-at-speed",
    number: "02",
    theme: "maroon",
    tags: ["Contract Staffing", "Enterprise Fintech", "US"],
    title: "Delivering specialized engineering talent at speed, without compromising quality.",
    stats: [
      { value: "2.5 weeks", label: "From search to onboarding" },
      { value: "2 critical hires", label: "Enterprise modernization expertise" },
      { value: "Quality-Driven", label: "Precision in talent selection" },
    ],
    sections: [
      [
        "An enterprise fintech organization needed an experienced Software Architect and Senior Software Developer with AI-native expertise to modernize its multi-tenant applications, reduce operational expenses and optimize resource utilization.",
        "With only three weeks remaining before the Q4 hiring freeze, unfilled positions risked the loss of allocated budget and delays to a strategic modernization initiative.",
      ],
      [
        "Despite extensive efforts by the internal recruiting team and multiple staffing partners, the requirements remained unfilled.",
        "Finding specialized engineering talent with hands-on expertise in cloud-native applications, containerization, OpenShift and Azure Kubernetes, combined with immediate availability, made the search particularly challenging.",
      ],
      [
        "We executed a targeted search prioritizing architectural expertise, technical depth and onboarding readiness.",
        "Through focused technical evaluation and close stakeholder coordination, we accelerated the hiring process without compromising talent quality.",
      ],
      [
        "Successfully identified, secured and onboarded a Software Architect and Senior Software Developer within 2.5 weeks, ahead of the year-end hiring freeze and in alignment with the client’s technical expectations.",
        "The engagement demonstrated our ability to deliver speed and quality when business priorities demanded both.",
      ],
    ],
  },
  {
    slug: "in-house-technology-ownership",
    number: "03",
    theme: "teal",
    tags: ["Direct Hire", "Healthcare Technology", "US"],
    title: "From outsourced development to in-house technology ownership.",
    stats: [
      { value: "3 weeks", label: "Successful placement" },
      { value: "First", label: "Dedicated engineering hire" },
      { value: "In-house", label: "Technology capability" },
    ],
    sections: [
      [
        "A healthcare organization wanted to transition from outsourced software development toward building its own internal engineering capability.",
        "Increasing outsourcing costs, limited control over technology and data, and time-zone coordination challenges created the need for dedicated, in-house engineering expertise.",
      ],
      [
        "As the organization’s first engineering hire, the individual needed to bring technical ownership, independence and the ability to operate without an established engineering team.",
        "The requirement also demanded balanced expertise across Azure and SQL database technologies—a combination that significantly narrowed the available talent pool.",
      ],
      [
        "We focused on understanding the organization’s long-term technology objectives rather than simply matching technical skills.",
        "Our search prioritized candidates with complementary Azure and SQL expertise, independent problem-solving capabilities and the ability to take ownership within an evolving technical environment.",
      ],
      [
        "Successfully placed the organization’s first dedicated engineer within three weeks, establishing an important foundation for greater technology ownership, internal collaboration and reduced reliance on outsourced development.",
      ],
    ],
  },
  {
    slug: "dedicated-ai-engineering-team",
    number: "04",
    theme: "indigo",
    tags: ["Engineering Talent Pods", "Enterprise Fintech", "India"],
    title: "Building a dedicated engineering team for an AI-driven initiative.",
    stats: [
      { value: "5 of 6", label: "Engineering hires onboarded" },
      { value: "45 days", label: "Core team hiring timeline" },
      { value: "70+ days", label: "Specialized AI search" },
    ],
    sections: [
      [
        "An enterprise financial technology organization needed a dedicated, cross-functional engineering team to support the development of an AI agent within its existing technology ecosystem.",
        "The objective was to assemble complementary engineering capabilities while maintaining momentum on the product roadmap.",
      ],
      [
        "While most engineering positions had identifiable talent pools, securing specialized AI expertise proved particularly challenging.",
        "Intense market competition, competing offers and rapidly changing candidate availability created uncertainty around onboarding timelines.",
      ],
      [
        "We developed a coordinated hiring strategy focused on complementary capabilities rather than treating each position as an isolated search.",
        "When competition for specialized AI talent threatened hiring timelines, we adapted our strategy and identified a backend engineer with additional AI expertise who could support the team’s immediate development needs while the specialized search continued.",
      ],
      [
        "Successfully hired and onboarded five of the six engineers, with the core team hired within approximately 45 days.",
        "Our adaptive recruiting strategy helped establish complementary capabilities and supported development continuity while the specialized AI search extended beyond 70 days.",
      ],
    ],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug);
}

// Page metadata for /staffing/case-studies/<slug>/page.js
export function caseStudyMetadata(slug) {
  const study = getCaseStudy(slug);
  const title = `Case Study ${study.number}: ${study.title.replace(/\.$/, "")} - i11 Labs`;
  const description = study.sections[0][0];
  const url = `https://i11labs.com/staffing/case-studies/${study.slug}`;
  return {
    title,
    description,
    ogTitle: title,
    url,
    ogDescription: description,
    ogUrl: url,
    ogType: "website",
    ogLocale: "en_US",
  };
}
