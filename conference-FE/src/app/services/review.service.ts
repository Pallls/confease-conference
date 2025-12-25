import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Review } from '../models/review.model';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  private baseUrl = 'http://localhost:8081/api/reviews';

  // ⚠️ 先写死 reviewerId（之后可以从 auth / assignment 拿）
  private reviewerId = 1;

  constructor(private http: HttpClient) {}

  // ✅ GET all reviews
  getAll(): Observable<Review[]> {
    return this.http.get<Review[]>(this.baseUrl);
  }

  // ✅ GET by id
  getById(id: number): Observable<Review> {
    return this.http.get<Review>(`${this.baseUrl}/${id}`);
  }

  // ✅ GET my reviews（给 My Reviews 页面）
  getMyReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(
      `${this.baseUrl}/reviewer/${this.reviewerId}`
    );
  }

  // ✅ CREATE review（⭐ 关键修改在这里）
  create(review: Review): Observable<Review> {

    const payload: Review = {
      ...review,
      reviewer_id: this.reviewerId
    };

    console.log('POST review payload:', payload);

    return this.http.post<Review>(this.baseUrl, payload);
  }

  // ✅ UPDATE review
  updateReview(id: number, review: Review): Observable<Review> {
    return this.http.put<Review>(`${this.baseUrl}/${id}`, review);
  }

  // ✅ DELETE review
  deleteReview(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
