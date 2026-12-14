import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata = {
  title: "MetricsMaster Privacy Policy - Data Protection by i11Labs",
  description:
    "Learn how MetricsMaster by i11Labs protects your data. Your data stays within your Snowflake account with enterprise-grade security, privacy-first architecture, and zero external data access.",
  openGraph: {
    title: "MetricsMaster Privacy Policy - Data Protection by i11Labs",
    description:
      "MetricsMaster ensures your data never leaves your Snowflake environment. Explore how we handle data, security, and privacy.",
    url: "https://www.i11labs.com/metrics-master/privacy-policy",
    type: "website",
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.i11labs.com/metrics-master/privacy-policy",
  },
};

export default function PrivacyPolicy() {
  return <PrivacyPolicyClient />;
}