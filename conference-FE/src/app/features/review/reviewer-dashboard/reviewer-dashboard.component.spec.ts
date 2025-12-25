import { Component, OnInit } from '@angular/core';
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

  reviewerId = 1; // demo
  assignments$!: Observable<ReviewAssignment[]>;

  constructor(
    private service: ReviewAssignmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ 第一次进 dashboard
    this.loadAssignments();

    // ✅ 每次 navigate 回来都会 refresh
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
    this.router.navigate(['/review', id]);
  }
}
