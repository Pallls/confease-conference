import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

import { ReviewService } from '../../../services/review.service';
import { ReviewAssignmentService } from '../../../services/review-assignment.service';
import { Review } from '../../../models/review.model';

@Component({
  standalone: true,
  selector: 'app-review-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './review-form.component.html',
  styleUrls: ['./review-form.components.scss']
})
export class ReviewFormComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  submitting = false;
  error = '';
  isAdminRoute = false;
  isChairRoute = false; // ✅ Add Chair detection

  assignmentId!: number;

  review: Review = {
    assignment_id: 1,
    overall_score: 1,
    comments_to_author: '',
    comments_to_chair: '',
    recommendation: 'accept',
  };

  constructor(
    private route: ActivatedRoute,
    private reviewService: ReviewService,
    private assignmentService: ReviewAssignmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Detect current route context
    this.isAdminRoute = this.router.url.startsWith('/admin');
    this.isChairRoute = this.router.url.startsWith('/chair');
    
    const id = this.route.snapshot.paramMap.get('assignmentId');

    if (!id) {
      this.error = 'Invalid assignment ID';
      return;
    }

    this.assignmentId = Number(id);
    this.review.assignment_id = this.assignmentId;
  }

  submit(): void {
    if (this.submitting) return;

    this.submitting = true;
    this.error = '';

    console.log('Submitting review:', this.review);

    this.reviewService.create(this.review).subscribe({
      next: () => {
        this.assignmentService
          .markAsSubmitted(this.assignmentId)
          .pipe(finalize(() => (this.submitting = false)))
          .subscribe({
            next: () => {
              alert('Review submitted successfully');
              // ✅ Navigate based on context (Admin, Chair, or Reviewer)
              if (this.isAdminRoute) {
                this.router.navigate(['/admin/review-dashboard']);
              } else if (this.isChairRoute) {
                this.router.navigate(['/chair/review-dashboard']);
              } else {
                this.router.navigate(['/reviewer/dashboard']);
              }
            },
            error: (err) => {
              console.error(err);
              this.error = 'Review saved, but failed to update assignment status';
            }
          });
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to submit review';
        this.submitting = false;
      }
    });
  }

  cancel(): void {
    // ✅ Navigate based on context (Admin, Chair, or Reviewer)
    if (this.isAdminRoute) {
      this.router.navigate(['/admin/review-dashboard']);
    } else if (this.isChairRoute) {
      this.router.navigate(['/chair/review-dashboard']);
    } else {
      this.router.navigate(['/reviewer/dashboard']);
    }
  }
}