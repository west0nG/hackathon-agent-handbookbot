export const MOCK_KNOWLEDGE_BASE = {
  documentTitle: "Acme Corp Employee Handbook 2024",
  ingestedAt: "2024-03-01T09:15:00Z",
  chunkCount: 52,
  sections: [
    "Welcome & Company Culture",
    "Benefits & Insurance",
    "PTO & Leave Policy",
    "Equipment & IT Setup",
    "Remote Work Policy",
    "Performance Reviews",
    "Code of Conduct",
    "Expense Reimbursement",
    "Learning & Development",
    "Offboarding"
  ],
  sourceType: "google_doc",
  sourceUrl: "https://docs.google.com/document/d/abc123/edit",
}

export const INITIAL_MESSAGES = [
  {
    id: "msg-000",
    role: "bot",
    author: "HandbookBot",
    avatarInitials: "HB",
    text: "Hi! I'm HandbookBot. I can answer questions about your company policies based on the employee handbook. Try one of the scenarios on the left, or type your own question.",
    timestamp: "9:00 AM",
  }
]

export const PRESET_SCENARIOS = [
  {
    id: 1,
    label: "Health insurance start date",
    question: "When does my health insurance kick in?",
    answer: "Your health insurance coverage begins on the first day of the month following your start date. For example, if you started on March 15, your coverage starts April 1.",
    citation: {
      sectionTitle: "Benefits & Insurance, Section 4.1 — Health Coverage Enrollment",
      excerpt: "Coverage begins on the first day of the month following the employee's start date."
    },
    confidence: "high",
    triggersEscalation: false,
  },
  {
    id: 2,
    label: "PTO accrual rate",
    question: "How many PTO days do I accrue per month?",
    answer: "Full-time employees accrue 1.5 days of PTO per month (18 days per year) for the first two years of employment. After two years, the rate increases to 2 days per month (24 days per year).",
    citation: {
      sectionTitle: "PTO & Leave Policy, Section 5.2 — Accrual Schedule",
      excerpt: "Full-time employees accrue PTO at a rate of 1.5 days per month during the first 24 months of employment."
    },
    confidence: "high",
    triggersEscalation: false,
  },
  {
    id: 3,
    label: "Home office equipment stipend",
    question: "Is there a budget for home office equipment?",
    answer: "Yes, new employees receive a one-time $500 home office stipend within the first 30 days of employment. Submit receipts through Expensify tagged as 'Home Office Setup' for reimbursement.",
    citation: {
      sectionTitle: "Equipment & IT Setup, Section 3.4 — Home Office Stipend",
      excerpt: "Each new hire is eligible for a one-time home office equipment stipend of $500, claimable within 30 days of start date."
    },
    confidence: "medium",
    triggersEscalation: false,
  },
  {
    id: 4,
    label: "Out-of-state urgent care",
    question: "Can I use my health insurance at urgent care if I'm traveling out of state?",
    answer: "",
    citation: null,
    confidence: "low",
    triggersEscalation: true,
  },
]

export const MOCK_ESCALATIONS = [
  {
    id: "esc-001",
    question: "Can I use my health insurance at urgent care if I'm traveling out of state?",
    askedBy: "Aisha Chen",
    askedByInitials: "AC",
    channel: "#onboarding",
    askedAt: "2024-03-01T10:28:00Z",
    draftAnswer: "Yes, your Aetna PPO plan covers urgent care visits nationwide at in-network rates. Keep your insurance card with you when traveling. To find in-network urgent care facilities, use the Aetna provider search at aetna.com or call the member services number on your card.",
    status: "pending",
    resolvedAt: null,
    handlerName: null,
    finalAnswer: null,
  },
  {
    id: "esc-002",
    question: "What happens to my unvested stock options if I leave the company before my cliff?",
    askedBy: "Jordan Park",
    askedByInitials: "JP",
    channel: "#onboarding",
    askedAt: "2024-02-28T14:15:00Z",
    draftAnswer: "Unvested stock options are forfeited upon voluntary resignation or termination before the vesting cliff. The one-year cliff means no options vest in the first 12 months. After the cliff, 25% vest immediately and the remainder vests monthly over the following 36 months.",
    status: "pending",
    resolvedAt: null,
    handlerName: null,
    finalAnswer: null,
  },
  {
    id: "esc-003",
    question: "Can I roll over unused PTO to next year?",
    askedBy: "Priya Nair",
    askedByInitials: "PN",
    channel: "#general",
    askedAt: "2024-02-26T09:42:00Z",
    draftAnswer: "PTO rollover policy allows employees to carry up to 5 unused PTO days into the next calendar year. Any unused PTO beyond 5 days expires on December 31. There is no payout for expired PTO.",
    status: "approved",
    resolvedAt: "2024-02-26T09:55:00Z",
    handlerName: "Marcus Webb",
    finalAnswer: "PTO rollover policy allows employees to carry up to 5 unused PTO days into the next calendar year. Any unused PTO beyond 5 days expires on December 31. There is no payout for expired PTO.",
  },
]

export const MOCK_GAP_CLUSTERS = [
  {
    id: "gap-001",
    label: "Out-of-state / travel healthcare coverage",
    count: 7,
    exampleQuestions: [
      "Can I use my insurance at urgent care out of state?",
      "Does my health plan cover emergencies when I travel internationally?",
      "Is my dental covered if I see a dentist in another state?",
      "What's the process for getting reimbursed for out-of-network ER visits while traveling?",
    ],
    suggestedSection: "Benefits & Insurance, Section 4.1",
    resolved: false,
  },
  {
    id: "gap-002",
    label: "Stock option vesting and cliff rules",
    count: 5,
    exampleQuestions: [
      "What happens to my stock options if I leave before the cliff?",
      "When does my equity start vesting?",
      "How do I exercise my options after they vest?",
    ],
    suggestedSection: "Compensation & Equity, Section 7.3",
    resolved: false,
  },
  {
    id: "gap-003",
    label: "Parental leave eligibility and duration",
    count: 4,
    exampleQuestions: [
      "How long is parental leave for primary caregivers?",
      "Am I eligible for paternity leave in my first year?",
      "Does parental leave apply to adoptive parents?",
    ],
    suggestedSection: "PTO & Leave Policy, Section 5.5",
    resolved: false,
  },
  {
    id: "gap-004",
    label: "401k employer match and vesting schedule",
    count: 3,
    exampleQuestions: [
      "When does the company 401k match vest?",
      "What percentage does the company match on 401k contributions?",
      "Can I change my 401k contribution mid-year?",
    ],
    suggestedSection: "Benefits & Insurance, Section 4.4",
    resolved: false,
  },
  {
    id: "gap-005",
    label: "Remote work stipend and internet reimbursement",
    count: 2,
    exampleQuestions: [
      "Does the company reimburse for internet costs when working remotely?",
      "Is there a monthly stipend for remote work expenses?",
    ],
    suggestedSection: "Remote Work Policy, Section 6.2",
    resolved: false,
  },
]
