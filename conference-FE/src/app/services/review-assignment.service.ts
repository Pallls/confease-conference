import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReviewAssignment } from '../models../../models/review-assignment';

@Injectable({ providedIn: 'root' })
export class ReviewAssignmentService {

  private baseUrl = 'http://localhost:8081/api/assignments';

  constructor(private http: HttpClient) {}

  getByReviewer(reviewerId: number): Observable<ReviewAssignment[]> {
    return this.http.get<ReviewAssignment[]>(
      `${this.baseUrl}/reviewer/${reviewerId}`
    );
  }

  // ✅ 对应：PUT /api/assignments/{id}/submit
  markAsSubmitted(assignmentId: number): Observable<void> {
    return this.http.put<void>(
      `${this.baseUrl}/${assignmentId}/submit`,
      {}
    );
  }
}
