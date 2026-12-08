/**
 * Add real parent testimonials here (with their permission). Leave the list empty to show
 * clearly-labelled sample cards instead.
 */
export interface Story { id: string; name: string; location: string | null; quote: string; rating: number; sample?: boolean }

export const STORIES: Story[] = [
  // { id: "1", name: "Anita", location: "Edmonton", rating: 5, quote: "Priyanka helped us turn bedtime from a battle into our favourite part of the day." },
];
