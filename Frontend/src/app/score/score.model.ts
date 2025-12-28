export interface ScoreCriterion {
  criterion_id: number;
  name: string;
  description: string;
}

export interface ReviewScore {
  review_id: number;
  criterion_id: number;
  score: number;
}