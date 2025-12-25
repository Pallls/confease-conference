import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ScoreCriterion } from './score.model';

@Injectable({
  providedIn: 'root'
})
export class ScoreCriterionService {
  private apiUrl = 'http://localhost:8081/api/score-criteria';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ScoreCriterion[]> {
    return this.http.get<ScoreCriterion[]>(this.apiUrl);
  }
}