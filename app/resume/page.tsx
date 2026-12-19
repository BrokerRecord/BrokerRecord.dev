import type { Metadata } from "next";
import { ResumePage } from "@/components/Resume";
export const metadata: Metadata = {
  title: "Resume · CV",
  description: "Resume of Awa Mbaye, junior data analyst (SQL, Python, Power BI), in French and English.",
  alternates: { canonical: "/resume/" },
};
export default function Page() { return <ResumePage />; }
