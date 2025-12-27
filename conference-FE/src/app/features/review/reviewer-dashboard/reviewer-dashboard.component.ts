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

  constructor(
    private service: ReviewAssignmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAssignments();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.loadAssignments();
      });
  }

  loadAssignments() {
    this.assignments$ = this.service.getByReviewer(this.reviewerId);
  }

  goReview(id: number) {
    // ✅ Use relative navigation since we're already inside /reviewer
    this.router.navigate(['/reviewer/review', id]);
    
    // OR use relative path:
    // this.router.navigate(['review', id], { relativeTo: this.route });
  }
}