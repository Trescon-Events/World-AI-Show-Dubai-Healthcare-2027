import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speaker Application | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Share the deployment you would present, the day it fits and the format that suits it. Every session must state the problem, the regulatory and deployment status, the supplier's role and the measurable result.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}