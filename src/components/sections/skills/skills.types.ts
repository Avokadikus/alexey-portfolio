export type SkillGroup = {
  readonly id: string;
  readonly title: string;
  readonly label: string;
  readonly description: string;
  readonly skills: readonly string[];
  readonly tools: readonly string[];
};