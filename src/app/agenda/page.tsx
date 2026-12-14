import type { Metadata } from "next";
import { AgendaPage } from "./AgendaPage";

export const metadata: Metadata = {
  title: "Agenda Overview | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Two days, two rooms. Day 1: diagnostics, approval, imaging, pathology and precision medicine. Day 2: care delivery and clinical operations. Buyer-led panels and eight closed-door roundtables.",
};

export default function Page() {
  return <AgendaPage />;
}
