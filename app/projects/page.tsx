import type { Metadata } from "next";
import { AllProjects } from "@/components/HubPage";
export const metadata: Metadata = { title: "All projects" };
export default function Page() { return <AllProjects />; }
