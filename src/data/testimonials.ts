export type StaticTestimonial = {
  id: string;
  name: string;
  initials: string;
  role: string;
  content: string;
  rating: number;
  published: boolean;
};

/**
 * Real customer reviews only — the section stays hidden while this list is empty.
 * Add a review per entry: name, initials, role (e.g. "High Level, Makurdi"), content, rating.
 */
const seed: Omit<StaticTestimonial, "id">[] = [];

export const testimonials: StaticTestimonial[] = seed.map((t, i) => ({
  id: `tst_${i + 1}`,
  ...t,
}));
