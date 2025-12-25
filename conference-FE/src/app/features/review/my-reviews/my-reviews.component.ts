import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { ReviewService } from '../../../services/review.service';
import { Review } from '../../../models/review.model';

@Component({
  standalone: true,
  selector: 'app-my-reviews',
  imports: [CommonModule, FormsModule],
  templateUrl: './my-reviews.component.html',
  styleUrls: ['./my-reviews.component.scss']
})
export class MyReviewsComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  reviews$!: Observable<Review[]>;

  // 控制 Actions menu
  openActionsId: number | null = null;

  // 控制 inline edit
  editingReviewId: number | null = null;
  editCache!: Review;

  constructor(private reviewService: ReviewService) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews() {
    this.reviews$ = this.reviewService.getAll();
  }

  toggleActions(id: number | null | undefined) {
    if (!id) return;
    this.openActionsId = this.openActionsId === id ? null : id;
  }

  // ===== UPDATE =====
  startEdit(review: Review) {
    this.editingReviewId = review.review_id!;
    this.editCache = { ...review }; // clone
    this.openActionsId = null;
  }

  cancelEdit() {
    this.editingReviewId = null;
  }

  saveEdit() {
    if (!this.editCache.review_id) return;

    this.reviewService
      .updateReview(this.editCache.review_id, this.editCache)
      .subscribe({
        next: () => {
          alert('Review updated');
          this.editingReviewId = null;
          this.loadReviews();
        },
        error: () => alert('Update failed')
      });
  }

  // ===== DELETE =====
  delete(reviewId: number | null | undefined) {
    if (!reviewId) return;
    if (!confirm('Delete this review?')) return;

    this.reviewService.deleteReview(reviewId).subscribe({
      next: () => {
        alert('Review deleted');
        this.loadReviews();
      },
      error: () => alert('Delete failed')
    });

    this.openActionsId = null;
  }
}
