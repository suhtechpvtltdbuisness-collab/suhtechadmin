import { GraduationCap } from "lucide-react";

const TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

/** Job openings on /careers (src/models/Job.js). */
export const jobs = {
  key: "jobs",
  endpoint: "/jobs",
  title: "Job Openings",
  singular: "Job",
  createLabel: "Post a job",
  icon: GraduationCap,
  description: "Open positions listed on the Careers page.",
  searchFields: ["title", "location", "type"],
  titleKey: "title",
  columns: [
    { key: "title", label: "Role", type: "primary", subtitle: "location" },
    { key: "type", label: "Type" },
    { key: "isActive", label: "Accepting", type: "boolean", labels: ["Open", "Closed"], toggle: true },
    { key: "createdAt", label: "Posted", type: "relative" },
  ],
  filters: [
    { key: "type", label: "Type", options: TYPES },
    { key: "isActive", label: "Status", options: [{ value: true, label: "Open" }, { value: false, label: "Closed" }] },
  ],
  defaults: { type: "Full-time", location: "Remote", isActive: true },
  fields: [
    { name: "title", label: "Job title", required: true, full: true },
    { name: "type", label: "Employment type", type: "select", options: TYPES },
    { name: "location", label: "Location" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "responsibilities", label: "Responsibilities", type: "tags" },
    { name: "requirements", label: "Requirements", type: "tags" },
    { name: "isActive", label: "Accepting applications", type: "switch" },
  ],
};
