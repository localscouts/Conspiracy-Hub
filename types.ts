
export interface ConspiracyReference {
  title: string;
  url: string;
}

export interface Conspiracy {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  counterArguments: string[];
  references: ConspiracyReference[];
}
