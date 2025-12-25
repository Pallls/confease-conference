import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { ReviewFormComponent } from './review-form.component';
import { ReviewService } from '../../../services/review.service';
import { Review } from '../../../models/review.model';

describe('ReviewFormComponent', () => {
  let component: ReviewFormComponent;
  let fixture: ComponentFixture<ReviewFormComponent>;
  let reviewServiceSpy: jasmine.SpyObj<ReviewService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    reviewServiceSpy = jasmine.createSpyObj('ReviewService', [
      'create',
      'updateReview'
    ]);

    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ReviewFormComponent, FormsModule],
      providers: [
        { provide: ReviewService, useValue: reviewServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewFormComponent);
    component = fixture.componentInstance;
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  /* =============================
     CREATE review
  ============================== */
  it('should call create() when review_id is missing', () => {
    const mockReview: Review = {
      assignment_id: 10,
      overall_score: 90,
      recommendation: 'accept',
      comments_to_author: 'Good paper',
      comments_to_chair: 'Strong accept'
    };

    component.review = mockReview;
    reviewServiceSpy.create.and.returnValue(of(mockReview));

    component.submit();

    expect(reviewServiceSpy.create).toHaveBeenCalledWith(mockReview);
  });

  /* =============================
     UPDATE review
  ============================== */
  it('should call updateReview() when review_id exists', () => {
    const mockReview: Review = {
      review_id: 1,
      assignment_id: 10,
      overall_score: 70,
      recommendation: 'revision',
      comments_to_author: 'Needs improvement',
      comments_to_chair: 'Borderline'
    };

    component.review = mockReview;
    reviewServiceSpy.updateReview.and.returnValue(of(mockReview));

    component.submit();

    expect(reviewServiceSpy.updateReview).toHaveBeenCalledWith(
      1,
      mockReview
    );
  });
});
