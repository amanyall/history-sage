import { Library, Milestone, SearchCheck } from "lucide-react";

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "/explore", label: "Explore" },
];

export const features = [
  {
    title: "Timeline Context",
    description: "Compare eras, movements, and turning points without losing the broader arc.",
    Icon: Milestone,
  },
  {
    title: "Source Literacy",
    description: "Frame primary and secondary sources with simple cues for careful reading.",
    Icon: Library,
  },
  {
    title: "Guided Reasoning",
    description: "Turn scattered facts into claims, evidence, and concise historical arguments.",
    Icon: SearchCheck,
  },
];

export const sourceCards = [
  {
    type: "Primary",
    title: "Cahiers de doleances",
    note: "Local grievances before the Estates-General.",
  },
  {
    type: "Context",
    title: "Fiscal crisis",
    note: "Debt, taxation, and pressure on royal authority.",
  },
  {
    type: "Analysis",
    title: "Public sphere",
    note: "Pamphlets, salons, and popular mobilization.",
  },
];
