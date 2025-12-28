import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReviewScore } from './score.model';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {
  private apiUrl = 'http://localhost:8081/api/review-scores';

  constructor(private http: HttpClient) {}

  getScores(): Observable<ReviewScore[]> {
    return this.http.get<ReviewScore[]>(this.apiUrl);
  }

  addScore(score: ReviewScore): Observable<ReviewScore> {
    return this.http.post<ReviewScore>(this.apiUrl, score);
  }

  updateScore(score: ReviewScore): Observable<ReviewScore> {
    return this.http.put<ReviewScore>(`${this.apiUrl}/${score.review_id}/${score.criterion_id}`, score);
  }

  deleteScore(score: ReviewScore): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${score.review_id}/${score.criterion_id}`);
  }
}