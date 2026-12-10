export interface NationalEvent { month: number; day: number; year: number; title: string; category: "Government" | "Policy" | "Politics" | "National figure"; }

// Well-documented milestones in Botswana's national history.
export const BOTSWANA_HISTORY: NationalEvent[] = [
  { month: 3, day: 1, year: 1965, title: "First general election held; the Botswana Democratic Party wins", category: "Politics" },
  { month: 3, day: 3, year: 1965, title: "Seretse Khama becomes Prime Minister of Bechuanaland", category: "National figure" },
  { month: 4, day: 1, year: 1998, title: "Festus Mogae sworn in as Botswana's third President", category: "National figure" },
  { month: 4, day: 1, year: 2008, title: "Ian Khama sworn in as Botswana's fourth President", category: "National figure" },
  { month: 4, day: 1, year: 2018, title: "Mokgweetsi Masisi sworn in as Botswana's fifth President", category: "National figure" },
  { month: 6, day: 23, year: 1976, title: "The Pula replaces the South African Rand as Botswana's currency (Pula Day)", category: "Policy" },
  { month: 7, day: 13, year: 1980, title: "Sir Seretse Khama, first President of Botswana, passes away", category: "National figure" },
  { month: 7, day: 18, year: 1980, title: "Sir Ketumile Masire becomes Botswana's second President", category: "National figure" },
  { month: 7, day: 1, year: 1921, title: "Sir Seretse Khama born in Serowe (1 July 1921)", category: "National figure" },
  { month: 9, day: 30, year: 1966, title: "Botswana gains independence; Sir Seretse Khama becomes first President", category: "Government" },
  { month: 10, day: 1, year: 1982, title: "University of Botswana established as a national university", category: "Policy" },
  { month: 10, day: 30, year: 2024, title: "General election ends 58 years of BDP rule; UDC wins", category: "Politics" },
  { month: 11, day: 1, year: 2024, title: "Duma Boko sworn in as Botswana's sixth President", category: "National figure" },
].map((e) => (e.year === 1821 ? { ...e, year: 1921 } : e));

export function nationalEventsFor(date: Date) {
  const m = date.getMonth() + 1, d = date.getDate();
  const today = BOTSWANA_HISTORY.filter((e) => e.month === m && e.day === d);
  const month = BOTSWANA_HISTORY.filter((e) => e.month === m && e.day !== d).sort((a, b) => a.day - b.day);
  return { today, month };
}
