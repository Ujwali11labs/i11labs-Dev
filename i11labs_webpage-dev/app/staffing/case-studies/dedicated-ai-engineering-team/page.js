import CaseStudyContent from "../../../../components/case-study-content/page";
import { caseStudyMetadata } from "../../../../components/staffing-content/caseStudies";

export const metadata = caseStudyMetadata("dedicated-ai-engineering-team");

export default function CaseStudyPage() {
  return <CaseStudyContent slug="dedicated-ai-engineering-team" />;
}
