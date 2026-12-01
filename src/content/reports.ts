// Annual reports and audited financials.

export type Report = {
  title: string;
  year: string;
  kind: "Annual Report" | "Audited Financials" | "FCRA Disclosure" | "Governance" | "Certificate";
  size: string;
};

export const reports: Report[] = [
  { title: "Annual Report 2024–25", year: "2025", kind: "Annual Report", size: "8.2 MB" },
  { title: "Audited Financial Statements 2024–25", year: "2025", kind: "Audited Financials", size: "1.4 MB" },
  { title: "FCRA Quarterly Disclosure – Q2 FY26", year: "2025", kind: "FCRA Disclosure", size: "0.6 MB" },
  { title: "Annual Report 2023–24", year: "2024", kind: "Annual Report", size: "7.9 MB" },
  { title: "Audited Financial Statements 2023–24", year: "2024", kind: "Audited Financials", size: "1.3 MB" },
  { title: "Annual Report 2022–23", year: "2023", kind: "Annual Report", size: "7.1 MB" },
  { title: "Annual Report 2021–22", year: "2022", kind: "Annual Report", size: "6.4 MB" },
  { title: "Annual Report 2020–21", year: "2021", kind: "Annual Report", size: "5.8 MB" },
];

export const policies: Report[] = [
  { title: "Child Protection Policy", year: "2024", kind: "Governance", size: "0.3 MB" },
  { title: "Prevention of Sexual Harassment (POSH) Policy", year: "2024", kind: "Governance", size: "0.2 MB" },
  { title: "Whistleblower Policy", year: "2024", kind: "Governance", size: "0.2 MB" },
  { title: "80G Certificate", year: "2023", kind: "Certificate", size: "0.1 MB" },
  { title: "12A Registration Certificate", year: "2023", kind: "Certificate", size: "0.1 MB" },
  { title: "FCRA Registration Certificate", year: "2022", kind: "Certificate", size: "0.1 MB" },
  { title: "CSR-1 Registration", year: "2022", kind: "Certificate", size: "0.1 MB" },
];
