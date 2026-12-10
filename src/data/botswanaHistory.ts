export interface NationalEvent { month: number; day: number; year: number; title: string; category: "Government" | "Policy" | "Politics" | "National figure"; }

// Well-documented milestones in Botswana's national history, checked against
// reference sources. Every calendar month carries at least one entry so the
// dashboard's "On This Day" card is never blank.
export const BOTSWANA_HISTORY: NationalEvent[] = [
  { month: 1, day: 26, year: 2025, title: "Dr Gaositwe Chiepe, Botswana's first female Cabinet minister, dies aged 102", category: "National figure" },

  { month: 2, day: 21, year: 1923, title: "Khama III, Kgosi of the Bangwato, dies at Serowe", category: "National figure" },
  { month: 2, day: 25, year: 1966, title: "Bechuanaland independence conference opens at Marlborough House in London", category: "Politics" },
  { month: 2, day: 28, year: 1962, title: "Bechuanaland Democratic Party, now the BDP, founded in Gaborone by Seretse Khama", category: "Politics" },

  { month: 3, day: 1, year: 1965, title: "First general election under universal suffrage; the BDP wins in a landslide and Seretse Khama becomes Prime Minister", category: "Politics" },
  { month: 3, day: 30, year: 2020, title: "First three COVID-19 cases confirmed in Botswana", category: "Government" },
  { month: 3, day: 31, year: 1885, title: "Bechuanaland Protectorate established by the United Kingdom", category: "Government" },

  { month: 4, day: 1, year: 1998, title: "Festus Mogae sworn in as Botswana's third President", category: "National figure" },
  { month: 4, day: 1, year: 2008, title: "Ian Khama sworn in as Botswana's fourth President", category: "National figure" },
  { month: 4, day: 1, year: 2018, title: "Mokgweetsi Masisi sworn in as Botswana's fifth President", category: "National figure" },
  { month: 4, day: 15, year: 1977, title: "Botswana Defence Force established by an Act of Parliament", category: "Government" },

  { month: 5, day: 8, year: 2026, title: "Former President Festus Mogae dies aged 86", category: "National figure" },
  { month: 5, day: 15, year: 2026, title: "National day of mourning for former President Festus Mogae", category: "Government" },

  { month: 6, day: 22, year: 2017, title: "Former President Ketumile Masire dies aged 91", category: "National figure" },
  { month: 6, day: 23, year: 1968, title: "De Beers Botswana Mining Company formed, later renamed Debswana", category: "Policy" },

  { month: 7, day: 1, year: 1921, title: "Sir Seretse Khama, first President of Botswana, born in Serowe", category: "National figure" },
  { month: 7, day: 13, year: 1980, title: "Sir Seretse Khama, first President of Botswana, dies in Gaborone", category: "National figure" },
  { month: 7, day: 18, year: 1980, title: "Ketumile Masire sworn in as Botswana's second President", category: "National figure" },
  { month: 7, day: 23, year: 1925, title: "Ketumile Masire, second President of Botswana, born in Kanye", category: "National figure" },

  { month: 8, day: 9, year: 2012, title: "Nijel Amos wins Botswana's first Olympic medal, silver in the 800 m at London", category: "National figure" },
  { month: 8, day: 23, year: 1976, title: "The pula replaces the South African rand and the Bank of Botswana is established (Pula Day)", category: "Policy" },

  { month: 9, day: 8, year: 1984, title: "General election won by the BDP; Ketumile Masire returns as President", category: "Politics" },
  { month: 9, day: 30, year: 1966, title: "Botswana gains independence; Sir Seretse Khama becomes first President", category: "Government" },

  { month: 10, day: 1, year: 1982, title: "University of Botswana established as a national university", category: "Policy" },
  { month: 10, day: 3, year: 1965, title: "Botswana National Front founded", category: "Politics" },
  { month: 10, day: 16, year: 2009, title: "General election; Margaret Nasha becomes the first woman Speaker of the National Assembly", category: "Politics" },
  { month: 10, day: 18, year: 1969, title: "General election won by the BDP", category: "Politics" },
  { month: 10, day: 26, year: 1974, title: "General election; the first two women enter Parliament", category: "Politics" },
  { month: 10, day: 30, year: 2024, title: "General election ends 58 years of BDP rule; the UDC wins", category: "Politics" },

  { month: 11, day: 1, year: 2024, title: "Duma Boko sworn in as Botswana's sixth President", category: "National figure" },

  { month: 12, day: 6, year: 1965, title: "Bechuanaland People's Party founded by Mpho and K. T. Motsete", category: "Politics" },
  { month: 12, day: 13, year: 1999, title: "International Court of Justice rules that Sedudu (Kasikili) Island belongs to Botswana", category: "Government" },
];

export function nationalEventsFor(date: Date) {
  const m = date.getMonth() + 1, d = date.getDate();
  const today = BOTSWANA_HISTORY.filter((e) => e.month === m && e.day === d);
  const month = BOTSWANA_HISTORY.filter((e) => e.month === m && e.day !== d).sort((a, b) => a.day - b.day);
  return { today, month };
}
