/** The 5-question quiz that builds a recovery plan before the waitlist signup. */

export const QUIZ = [
  {
    id: "sport",
    q: "What does your week look like?",
    options: ["Running", "Gym & strength", "Team sports", "Cycling or swimming", "A desk job, light activity", "Just getting started"],
  },
  {
    id: "days",
    q: "How many days a week are you active?",
    options: ["1–2 days", "3–4 days", "5 or more"],
  },
  {
    id: "area",
    q: "Where do you feel it most?",
    options: ["Legs", "Hips & lower back", "Shoulders & neck", "All over"],
  },
  {
    id: "time",
    q: "How much time can you give recovery each day?",
    options: ["5 minutes", "10 minutes", "15 minutes or more"],
  },
  {
    id: "goal",
    q: "What do you want most from recovery?",
    options: ["Less soreness", "Move more freely", "Stay consistent", "Better sleep and energy"],
  },
] as const;

export type QuizId = (typeof QUIZ)[number]["id"];
export type QuizAnswers = Partial<Record<QuizId, string>>;

export interface Plan {
  headline: string;
  summary: string;
  sessions: { title: string; minutes: number; when: string }[];
}

const SPORT_SESSION: Record<string, string> = {
  Running: "Runner Recovery",
  "Gym & strength": "Post-Gym Recovery",
  "Team sports": "Post-Sports Recovery",
  "Cycling or swimming": "Cyclist & Swimmer Recovery",
  "A bit of everything": "Post-Workout Recovery",
  "A desk job, light activity": "Desk Recovery",
  "Just getting started": "Gentle Mobility",
};

const AREA_SESSION: Record<string, string> = {
  Legs: "Sore Legs",
  "Hips & lower back": "Tight Hips & Lower Back",
  "Shoulders & neck": "Shoulder & Neck Mobility",
  "All over": "Full-Body Mobility",
};

const GOAL_SESSION: Record<string, string> = {
  "Less soreness": "Active Recovery",
  "Move more freely": "Gentle Mobility",
  "Stay consistent": "Quick Morning Recovery",
  "Better sleep and energy": "Bedtime Wind-Down",
};

const HEADLINE_FOCUS: Record<string, string> = {
  "A bit of everything": "your week",
  "A desk job, light activity": "your workday",
  "Just getting started": "a fresh start",
};

/** Turns quiz answers into a short example plan. */
export function buildPlan(a: QuizAnswers): Plan {
  const minutes = a.time === "5 minutes" ? 5 : a.time === "10 minutes" ? 10 : 15;
  const sport = a.sport ?? "A bit of everything";
  const area = a.area ?? "All over";
  const goal = a.goal ?? "Less soreness";
  const focus = area === "All over" ? "full-body" : area.toLowerCase();

  return {
    headline: `${minutes} minutes a day, built around ${HEADLINE_FOCUS[sport] ?? sport.toLowerCase()}`,
    summary: `A morning check-in, a Recovery score, and one ${minutes}-minute session a day with a focus on ${focus}. Aimed at: ${goal.toLowerCase()}.`,
    sessions: [
      { title: SPORT_SESSION[sport] ?? "Post-Workout Recovery", minutes, when: sport === "A desk job, light activity" ? "Midway through your day" : sport === "Just getting started" ? "Any day" : "After active days" },
      { title: AREA_SESSION[area] ?? "Full-Body Mobility", minutes, when: "When you feel tight" },
      { title: GOAL_SESSION[goal] ?? "Active Recovery", minutes: Math.min(minutes, 10), when: "Rest days" },
    ],
  };
}

/** Server-side check: keeps only known questions with known answers. */
export function cleanQuiz(input: unknown): QuizAnswers | null {
  if (typeof input !== "object" || input === null) return null;
  const raw = input as Record<string, unknown>;
  const out: QuizAnswers = {};
  for (const item of QUIZ) {
    const v = raw[item.id];
    if (typeof v === "string" && (item.options as readonly string[]).includes(v)) out[item.id] = v;
  }
  return Object.keys(out).length ? out : null;
}
