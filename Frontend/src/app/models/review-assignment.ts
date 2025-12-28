export interface ReviewAssignment {
  assignment_id: number;
  paper_id: number;
  reviewer_id: number;
  assigned_at: string;
  due_date: string;
  status: string;
}
