export type HeroData = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly primaryAction: HeroAction;
  readonly secondaryAction: HeroAction;
  readonly stack: readonly string[];
  readonly focus: HeroFocus;
};

export type HeroAction = {
  readonly label: string;
  readonly href: string;
};

export type HeroFocus = {
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
  readonly stats: readonly HeroStat[];
  readonly terminalLines: readonly string[];
};

export type HeroStat = {
  readonly label: string;
  readonly value: string;
};