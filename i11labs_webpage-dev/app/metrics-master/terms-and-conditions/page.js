import TermsClient from "./TermsClient";

export const metadata = {
  title: "MetricsMaster Terms and Conditions - i11Labs",
  description:
    "Read the Terms and Conditions for using MetricsMaster by i11Labs. Understand your rights, responsibilities, and usage guidelines for our enterprise metrics governance platform.",
  openGraph: {
    title: "MetricsMaster Terms and Conditions - i11Labs",
    description:
      "Review the official terms governing the use of MetricsMaster, including platform usage, responsibilities, and legal guidelines.",
    url: "https://www.i11labs.com/metrics-master/terms-and-conditions",
    type: "website",
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.i11labs.com/metrics-master/terms-and-conditions",
  },
};

export default function TermsAndConditions() {
  return <TermsClient />;
}