export type ProcessStep = {
  readonly id: string;
  readonly phase: string;
  readonly title: string;
  readonly description: string;
  readonly points: readonly string[];
};