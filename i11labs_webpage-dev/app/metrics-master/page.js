import MetricsMasterClient from "./MetricsMasterClient";

export const metadata = {
  title: "MetricsMaster - Enterprise Metrics Governance Platform by i11Labs",
  description:
    "MetricsMaster by i11Labs is an enterprise metrics governance platform built on Snowflake. Define, manage, and trust your business metrics with accuracy, consistency, and real-time insights.",
  openGraph: {
    title: "MetricsMaster - Enterprise Metrics Governance Platform by i11Labs",
    description:
      "Bring clarity to your data with MetricsMaster. Govern metrics, ensure consistency, and enable trusted decision-making — all within your Snowflake environment.",
    url: "https://www.i11labs.com/metrics-master",
    type: "website",
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.i11labs.com/metrics-master",
  },
};

export default function MetricsMaster() {
  return <MetricsMasterClient />;
}