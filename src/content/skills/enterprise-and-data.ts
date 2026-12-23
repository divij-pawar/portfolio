import type { SkillEntry } from '../../types';

const skillGroup: SkillEntry = {
  order: 60,
  category: "Enterprise & data",
  items: [
    "PeopleSoft",
    "Boomi",
    "Softdocs",
    "Salesforce",
    "Oracle Analytics",
    "Jira",
    "FERPA-compliant access control",
    "OCR",
    "Data migration & reconciliation",
    "ETL",
    "Real-time risk engines (P&L, SPAN margin, Greeks)",
  ],
  match: {
    "FERPA-compliant access control": ["FERPA"],
    "Data migration & reconciliation": ["migration", "reconciliation"],
  },
};

export default skillGroup;
