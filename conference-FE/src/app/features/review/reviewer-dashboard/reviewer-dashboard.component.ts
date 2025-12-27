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
  isAdminRoute = false; // ✅ Add this to detect if we're in admin context

  constructor(
    private service: ReviewAssignmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Detect if we're in admin route
    this.isAdminRoute = this.router.url.startsWith('/admin');
    
    this.loadAssignments();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isAdminRoute = this.router.url.startsWith('/admin');
        this.loadAssignments();
      });
  }

  loadAssignments() {
    this.assignments$ = this.service.getByReviewer(this.reviewerId);
  }

  goReview(id: number) {
    // ✅ Navigate to correct route based on context
    if (this.isAdminRoute) {
      this.router.navigate(['/admin/review', id]);
    } else {
      this.router.navigate(['/reviewer/review', id]);
    }
  }
}