import { GraduationCap } from "lucide-react";
import { activeColumn, activeField, activeFilter, autoSlug, orderField, slugField } from "./common";

const TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Remote"];

export const jobs = {
  key: "jobs",
  endpoint: "/admin/jobs",
  title: "Job Openings",
  singular: "Job",
  createLabel: "Post a job",
  icon: GraduationCap,
  description: "Open positions listed on the Careers page.",
  titleKey: "title",
  columns: [
    { key: "title", label: "Role", type: "primary", subtitle: "location" },
    { key: "department", label: "Department", hideBelow: "lg" },
    { key: "type", label: "Type" },
    activeColumn("Open", "Closed"),
    { key: "createdAt", label: "Posted", type: "relative" },
  ],
  filters: [{ key: "type", label: "Type", options: TYPES }, activeFilter("Open", "Closed")],
  defaults: { type: "Full-time", location: "Remote", isActive: true, sortOrder: 0 },
  fields: [
    { name: "title", label: "Job title", required: true, full: true },
    slugField,
    { name: "department", label: "Department" },
    { name: "type", label: "Employment type", type: "select", options: TYPES },
    { name: "location", label: "Location" },
    { name: "experience", label: "Experience", placeholder: "2-4 years" },
    { name: "salary", label: "Salary", placeholder: "₹8-12 LPA" },
    { name: "applyEmail", label: "Apply email", type: "email" },
    { name: "deadline", label: "Deadline", type: "date" },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "responsibilities", label: "Responsibilities", type: "tags" },
    { name: "requirements", label: "Requirements", type: "tags" },
    { name: "skills", label: "Skills", type: "tags" },
    orderField,
    activeField("Accepting applications"),
  ],
  compute: autoSlug,
};
