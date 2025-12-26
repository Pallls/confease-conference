import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ScoreService } from './score.service';
import { ScoreCriterionService } from './score-criterion.service';
import { ReviewScore, ScoreCriterion } from './score.model';

@Component({
  selector: 'app-score',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './score.html',
  styleUrls: ['./score.css']
})
export class ScoreComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private scoreService = inject(ScoreService);
  private criterionService = inject(ScoreCriterionService);

  // ===== Data =====
  scores: ReviewScore[] = [];
  criteria: ScoreCriterion[] = [];

  // ===== Form state =====
  isEditing = false;
  isAdding = false;
  editingScore: ReviewScore | null = null;
  newScore: ReviewScore = { review_id: 0, criterion_id: 0, score: 0 };

  // ===== UI state =====
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  isDeleting = false;

  canEdit = false;
  canDelete = false;
  canView = false;

  // ================= Lifecycle =================
  ngOnInit(): void {
    this.loadData(); // ✅ auto-load on page open
  }

  // ================= Data loading =================
  loadData(): void {
    if (this.isLoading) return; // 🔒 prevent overlap

    this.isLoading = true;
    this.errorMessage = '';

    // Create a timeout that will trigger after 15 seconds
    const timeoutId = setTimeout(() => {
      if (this.isLoading) { // Only trigger if still loading
        this.isLoading = false;
        this.errorMessage = 'Request timed out after 15 seconds. Backend may be offline.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.warn('Request timeout: Backend may be offline or slow');
      }
    }, 15000); // 15 seconds timeout

    this.criterionService.getAll().subscribe({
      next: (criteria) => {
        // Clear the timeout since we got the data
        clearTimeout(timeoutId);

        this.criteria = criteria;
        this.isLoading = false; // ✅ Stop loading when data arrives
        this.loadScores();
      },
      error: (error) => {
        clearTimeout(timeoutId);
        this.isLoading = false;
        this.errorMessage = 'Failed to load criteria.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.error('Error loading criteria:', error);
      }
    });
  }

  private loadScores(): void {
    this.scoreService.getScores().subscribe({
      next: (scores) => {
        this.scores = scores;
        this.isLoading = false;
        // Don't show success message on initial load or when submitting
        if (!this.isSubmitting) {
          this.showSuccessMessage(`Loaded ${scores.length} scores`);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load scores.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.error('Error loading scores:', error);
      }
    });
  }

  // ================= CRUD =================
  validateScore(score: ReviewScore): boolean {
    return score.review_id > 0 &&
      score.criterion_id > 0 &&
      score.score >= 0 &&
      score.score <= 10;
  }

  startAddScore(): void {
    if (this.isAdding) {
      this.cancelAdd();
      return;
    }
    
    this.isAdding = true;
    this.newScore = { review_id: 0, criterion_id: 0, score: 0 };
    // Clear any messages when starting to add
    this.errorMessage = '';
    this.successMessage = '';
  }

  addScore(score: ReviewScore): void {
    if (!this.validateScore(score)) {
      this.errorMessage = 'Please fill all required fields with valid values. Score must be between 0 and 10.';
      this.clearMessagesAfterDelay(this.errorMessage);
      return;
    }

    this.isSubmitting = true;
    this.scoreService.addScore(score).subscribe({
      next: (addedScore) => {
        this.isSubmitting = false;
        this.showSuccessMessage('Score added successfully!');
        this.cancelAdd();
        this.refreshDataSilently();
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Add failed. Please try again.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.error('Error adding score:', error);
      }
    });
  }

  cancelAdd(): void {
    this.isAdding = false;
    this.newScore = { review_id: 0, criterion_id: 0, score: 0 };
    this.errorMessage = '';
    this.successMessage = '';
  }

  editScore(score: ReviewScore): void {
    this.editingScore = { ...score };
    this.isEditing = true;
    // Clear any messages when starting to edit
    this.errorMessage = '';
    this.successMessage = '';
  }

  updateScore(): void {
    if (!this.editingScore || !this.validateScore(this.editingScore)) {
      this.errorMessage = 'Invalid score data for update';
      this.clearMessagesAfterDelay(this.errorMessage);
      return;
    }

    this.isSubmitting = true;
    this.scoreService.updateScore(this.editingScore).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showSuccessMessage('Score updated successfully!');
        this.cancelEdit();
        this.refreshDataSilently();
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Update failed. Please try again.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.error('Error updating score:', error);
      }
    });
  }

  deleteScore(score: ReviewScore): void {
    this.isDeleting = true;
    this.scoreService.deleteScore(score).subscribe({
      next: () => {
        this.showSuccessMessage('Score deleted successfully!');
        this.refreshDataSilently();
        this.isDeleting = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Delete failed. Please try again.';
        this.clearMessagesAfterDelay(this.errorMessage);
        console.error('Error deleting score:', error);
        this.isDeleting = false;
      }
    });
  }

  // ================= Helpers =================
  cancelEdit(): void {
    this.editingScore = null;
    this.isEditing = false;
    this.errorMessage = '';
    this.successMessage = '';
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

  // New helper method: Refresh data without showing loading messages
  private refreshDataSilently(): void {
    this.criterionService.getAll().subscribe({
      next: (criteria) => {
        this.criteria = criteria;
        this.scoreService.getScores().subscribe({
          next: (scores) => {
            this.scores = scores;
          },
          error: (error) => {
            console.error('Error silently refreshing scores:', error);
          }
        });
      },
      error: (error) => {
        console.error('Error silently refreshing criteria:', error);
      }
    });
  }

  // New helper method: Show success message with auto-clear
  private showSuccessMessage(msg: string): void {
    this.successMessage = msg;
    setTimeout(() => {
      if (this.successMessage === msg) {
        this.successMessage = '';
      }
    }, 3000);
  }

  // New helper method: Clear messages after delay
  private clearMessagesAfterDelay(messageToClear: string): void {
    setTimeout(() => {
      if (this.errorMessage === messageToClear) {
        this.errorMessage = '';
      }
      if (this.successMessage === messageToClear) {
        this.successMessage = '';
      }
    }, 5000);
  }
}