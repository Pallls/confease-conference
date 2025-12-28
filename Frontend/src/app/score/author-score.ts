import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScoreService } from './score.service';
import { ScoreCriterionService } from './score-criterion.service';
import { ReviewScore, ScoreCriterion } from './score.model';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-score-view-only',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './author-score.html',
  styleUrls: ['./author-score.css']
})
export class ScoreViewOnlyComponent implements OnInit {
  private scoreService = inject(ScoreService);
  private criterionService = inject(ScoreCriterionService);
  private authService = inject(AuthService);

  scores: ReviewScore[] = [];
  criteria: ScoreCriterion[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    const timeoutId = setTimeout(() => {
      if (this.isLoading) {
        this.isLoading = false;
        this.errorMessage = 'Request timed out.';
        setTimeout(() => this.errorMessage = '', 5000);
      }
    }, 15000);

    this.criterionService.getAll().subscribe({
      next: (criteria) => {
        clearTimeout(timeoutId);
        this.criteria = criteria;
        this.isLoading = false;
        this.loadScores();
      },
      error: (error) => {
        clearTimeout(timeoutId);
        this.isLoading = false;
        this.errorMessage = 'Failed to load criteria.';
        setTimeout(() => this.errorMessage = '', 5000);
        console.error('Error loading criteria:', error);
      }
    });
  }

  private loadScores(): void {
    this.scoreService.getScores().subscribe({
      next: (scores) => {
        this.scores = scores;
        this.isLoading = false;
        this.successMessage = `Loaded ${scores.length} scores`;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load scores.';
        setTimeout(() => this.errorMessage = '', 5000);
        console.error('Error loading scores:', error);
      }
    });
  }

  getCriterionName(id: number): string {
    return this.criteria.find(c => c.criterion_id === id)?.name ?? `#${id}`;
  }

  getAverageScore(): number {
    if (!this.scores.length) return 0;
    return +(this.scores.reduce((s, x) => s + x.score, 0) / this.scores.length).toFixed(1);
  }

  getHighestScore(): number {
    return this.scores.length ? Math.max(...this.scores.map(s => s.score)) : 0;
  }

  manualRefresh(): void {
    this.loadData();
  }

  getUserDisplayName(): string {
    return this.authService.getUserDisplayName();
  }
}