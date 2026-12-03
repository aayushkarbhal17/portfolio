export const MARQUEE_PHRASES: string[] = [
  "CURIOSITY ON LOOP",
  "BUILT DIFFERENT",
  "NEVER IN BETA",
  "CTRL + CREATE",
  "FIGURING IT OUT • BUILDING IT ANYWAY",
  "FROM CONCEPT TO COMMIT",
  "IN PURSUIT OF BETTER",
  "IMAGINATION IN MOTION",
  "MADE TO EXPLORE",
  "NEVER JUST THE USUAL",
  "NOT JUST FUNCTIONAL",
  "ENGINEERED TO EXPERIMENT",
  "NEVER ENOUGH TABS",
  "WHILE(ALIVE)",
];

export function getShuffledPhraseGroups(items: string[] = MARQUEE_PHRASES): string[][] {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return [
    shuffled.slice(0, 3),   // Divider 1 (after Hero): 3 phrases
    shuffled.slice(3, 5),   // Divider 2 (after About Me): 2 phrases
    shuffled.slice(5, 7),   // Divider 3 (after Tech Stack): 2 phrases
    shuffled.slice(7, 9),   // Divider 4 (after Experience): 2 phrases
    shuffled.slice(9, 12),  // Divider 5 (after Projects): 3 phrases
    shuffled.slice(12, 14), // Divider 6 (after Spaceship Game): 2 phrases
  ];
}

// Initial curated partition with zero repetitions across pages
export const INITIAL_PHRASE_GROUPS: string[][] = [
  ["CTRL + CREATE", "FROM CONCEPT TO COMMIT", "ENGINEERED TO EXPERIMENT"],
  ["BUILT DIFFERENT", "IMAGINATION IN MOTION"],
  ["NEVER ENOUGH TABS", "FIGURING IT OUT • BUILDING IT ANYWAY"],
  ["MADE TO EXPLORE", "NOT JUST FUNCTIONAL"],
  ["CURIOSITY ON LOOP", "IN PURSUIT OF BETTER", "NEVER IN BETA"],
  ["NEVER JUST THE USUAL", "WHILE(ALIVE)"],
];
