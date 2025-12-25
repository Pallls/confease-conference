export interface Review {
  review_id?: number;        // ✅ 创建时没有
  reviewer_id?: number;      // ✅ 后端决定
  assignment_id: number;
  overall_score: number;
  comments_to_author: string;
  comments_to_chair: string;
  recommendation: 'accept' | 'reject' | 'revision';
}
