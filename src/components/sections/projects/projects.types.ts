export type Project = {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: string;
  readonly year: string;
  readonly role: string;
  readonly description: string;
  readonly impact: string;
  readonly features: readonly string[];
  readonly stack: readonly string[];
  readonly isFeatured?: boolean;
};