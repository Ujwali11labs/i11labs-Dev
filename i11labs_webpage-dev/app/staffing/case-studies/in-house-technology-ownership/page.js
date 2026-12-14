import CaseStudyContent from "../../../../components/case-study-content/page";
import { caseStudyMetadata } from "../../../../components/staffing-content/caseStudies";

export const metadata = caseStudyMetadata("in-house-technology-ownership");

export default function CaseStudyPage() {
  return <CaseStudyContent slug="in-house-technology-ownership" />;
}
