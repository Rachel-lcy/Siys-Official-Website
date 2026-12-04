// The 5-week Dream It · Plan It · Build It curriculum shown in the student area.

// true: a unit opens once the one before it is complete. false: every unit is open from day one.
// Confirm with SIYS which way the program runs.
export const UNLOCK_IN_ORDER = true;
export const units = [
  {
    id: "1",
    week: 1,
    stage: "Dream it",
    title: "Identity and mindset",
    summary: "Turn your lived experience into your starting point.",
    // What the student leaves the unit with
    outcome: "Your strengths map",
    lesson: [
      "Under pressure, carbon becomes a diamond. The things you have been through are not a weakness, they are insight other people don't have.",
      "This week you will map your strengths, your passions and the problems you notice in your community.",
      "Your mentor match is announced this week. Bring your strengths map to your first check-in.",
    ],
    questions: [
      "What are three things people come to you for help with?",
      "Describe a challenge you have faced. What did it teach you?",
      "What problem in your community do you wish someone would fix?",
    ],
  },
  {
    id: "2",
    week: 2,
    stage: "Dream it",
    title: "Problem discovery",
    summary: "Find a real problem worth solving.",
    // What the student leaves the unit with
    outcome: "3 customer interviews",
    lesson: [
      "Every business starts with a problem. Good ideas come from listening, not guessing.",
      "This week you will talk to three people who have the problem you picked and write down what they say.",
      "Your personal dream is your why. Your overall dream is the business or career. Both matter.",
    ],
    questions: [
      "What is your personal dream, and why does it matter to you?",
      "What is your overall dream: the business or career you want to build?",
      "Who did you talk to this week, and what did you learn?",
    ],
  },
  {
    id: "3",
    week: 3,
    stage: "Plan it",
    title: "Strategy and money",
    summary: "Budgeting, pricing and your one-page plan.",
    // What the student leaves the unit with
    outcome: "A one-page business plan",
    lesson: [
      "A lean canvas fits your whole business on one page: the problem, your customers, your solution and how you make money.",
      "Pricing is a promise. Work out what it costs you to make one product or deliver one service, then decide what it is worth.",
      "Save, Plan, Build: financial literacy sessions are delivered with Momentum.",
    ],
    questions: [
      "Who is your customer? Describe one real person.",
      "How much will it cost you to make one product or deliver one service?",
      "What will you charge, and why?",
    ],
  },
  {
    id: "4",
    week: 4,
    stage: "Plan it",
    title: "Your brand and pitch",
    summary: "Values, colours, logo and a 60-second pitch.",
    // What the student leaves the unit with
    outcome: "Your brand and 60-second pitch",
    lesson: [
      "You are a brand: a Blueprint, a Relationship, an Agreement, a Nature and something Distinctive.",
      "Pick two values that represent you, then one north star. Each value links to a colour, and those become your brand colours.",
      "Practise your pitch out loud. Sixty seconds, one clear idea, one ask.",
    ],
    questions: [
      "Which two values represent you? Which one is your north star?",
      "Write your tagline in one sentence.",
      "Write your 60-second pitch.",
    ],
  },
  {
    id: "5",
    week: 5,
    stage: "Build it",
    title: "Graduation showcase",
    summary: "Present your journey to judges and guests.",
    // What the student leaves the unit with
    outcome: "Your showcase presentation",
    lesson: [
      "The Tower Challenge taught you that it is not about how many times you fail. It is about trying again, and helping others succeed.",
      "On graduation day you present your personal dream, overall dream, your why, your values, your colours, your logo and your plan.",
      "After graduation you join the SIYS alumni network and mentorship pathways.",
    ],
    questions: [
      "What did you learn from the Tower Challenge?",
      "What is the first step of your plan after graduation?",
      "Who will you ask for help, and what will you ask for?",
    ],
  },
];

export function getUnit(id) {
  return units.find((u) => u.id === id);
}
