import CaseStudyContent from "../../../../components/case-study-content/page";
import { caseStudyMetadata } from "../../../../components/staffing-content/caseStudies";

export const metadata = caseStudyMetadata("emerging-engineering-discipline");

export default function CaseStudyPage() {
  return <CaseStudyContent slug="emerging-engineering-discipline" />;
}
