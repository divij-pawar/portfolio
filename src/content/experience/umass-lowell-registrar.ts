import type { ExperienceEntry } from '../../types';

const role: ExperienceEntry = {
  title: "Software Developer / Automation Analyst",
  company: "UMass Lowell, Registrar's Office",
  location: "Lowell, MA",
  startDate: "Mar 2024",
  endDate: "Dec 2025",
  summary: "I built integrations, automations, and dashboards for the registrar's office while completing my Master's.",
  responsibilities: [
    "An integration between the Admissions office's Slate system and the Oracle PeopleSoft Student Information System through Boomi. It routes about 50,000 incoming admitted-student documents a year to the departments that need them, with FERPA-compliant access control.",
    "Python scripts for a 200,000+ record migration between PeopleSoft and Softdocs, including data cleaning, normalization, and OCR of typewritten transcripts dating to the early 1900s.",
    "A weekly cleanup and update job for student records that replaced a 2-hour manual process with one that runs in under 10 minutes.",
    "A Jira setup that serves as the registrar's central ticket intake: 50 staff across several teams submit dashboard, spreadsheet, Salesforce, and automation requests to a four-person dev team.",
    "Interactive dashboards in Oracle Analytics, including a classroom-utilization heatmap that helped the scheduling team allocate room sizes and spot underused rooms.",
    "A Python and QR-code attendance system for commencement that gave the registrar attendance data by department and degree level for seating and regalia forecasting.",
  ],
  stack: [
    "Python",
    "Oracle PeopleSoft",
    "Boomi",
    "Softdocs",
    "Salesforce",
    "Oracle Analytics",
    "Jira",
  ],
};

export default role;
