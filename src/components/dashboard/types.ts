export interface RecoveryCase {
  id: string;
  debtorName: string;
  debtorPhone: string;
  amount: string;
  daysOverdue: string;
  phase: "phase1" | "phase2" | "phase3" | "resolved";
  invoiceNumber: string;
  notes: string;
}

export const INITIAL_CASES: RecoveryCase[] = [
  { 
    id: "Case-09", 
    debtorName: "John Leahn", 
    debtorPhone: "+234 803 555 1201",
    amount: "₦70,000", 
    daysOverdue: "23 days", 
    phase: "phase1",
    invoiceNumber: "INV-2026-089",
    notes: "2 automated WhatsApp reminders delivered. Debtor opened notification."
  },
  { 
    id: "Case-10", 
    debtorName: "Adeaza John", 
    debtorPhone: "+234 812 444 8920",
    amount: "₦150,000", 
    daysOverdue: "45 days", 
    phase: "phase2",
    invoiceNumber: "INV-2026-064",
    notes: "Formal demand notice served via SMS and legal email dispatch."
  },
  { 
    id: "Case-11", 
    debtorName: "Emeka Okafor Enterprises", 
    debtorPhone: "+234 701 999 3321",
    amount: "₦980,000", 
    daysOverdue: "68 days", 
    phase: "phase3",
    invoiceNumber: "INV-2026-012",
    notes: "Final legal escalation pending Credit Bureau registration."
  },
];
