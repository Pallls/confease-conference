import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { ReviewAssignmentService } from '../../../services/review-assignment.service';
import { ReviewAssignment } from '../../../models/review-assignment';
import { Observable, filter } from 'rxjs';

@Component({
  selector: 'app-reviewer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reviewer-dashboard.component.html',
  styleUrls: ['./reviewer-dashboard.component.scss']
})
export class ReviewerDashboardComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  reviewerId = 1; // demo
  assignments$!: Observable<ReviewAssignment[]>;
  isAdminRoute = false;
  isChairRoute = false; // ✅ Add Chair detection

  constructor(
    private service: ReviewAssignmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Detect current route context
    this.isAdminRoute = this.router.url.startsWith('/admin');
    this.isChairRoute = this.router.url.startsWith('/chair');
    
    this.loadAssignments();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isAdminRoute = this.router.url.startsWith('/admin');
        this.isChairRoute = this.router.url.startsWith('/chair');
        this.loadAssignments();
      });
  }

  loadAssignments() {
    this.assignments$ = this.service.getByReviewer(this.reviewerId);
  }

  goReview(id: number) {
    // ✅ Navigate to correct route based on context (Admin, Chair, or Reviewer)
    if (this.isAdminRoute) {
      this.router.navigate(['/admin/review', id]);
    } else if (this.isChairRoute) {
      this.router.navigate(['/chair/review', id]);
    } else {
      this.router.navigate(['/reviewer/review', id]);
    }
  }
}