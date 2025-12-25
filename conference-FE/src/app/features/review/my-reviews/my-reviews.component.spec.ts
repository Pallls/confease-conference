import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { MyReviewsComponent } from './my-reviews.component';
import { ReviewService } from '../../../services/review.service';
import { Review } from '../../../models/review.model';

describe('MyReviewsComponent', () => {
  let component: MyReviewsComponent;
  let fixture: ComponentFixture<MyReviewsComponent>;
  let reviewServiceSpy: jasmine.SpyObj<ReviewService>;

  const mockReviews: Review[] = [
    {
      review_id: 1,
      assignment_id: 10,
      reviewer_id: 1,
      overall_score: 85,
      comments_to_author: 'Good work',
      comments_to_chair: '',
      recommendation: 'accept'
    },
    {
      review_id: 2,
      assignment_id: 11,
      reviewer_id: 1,
      overall_score: 60,
      comments_to_author: 'Needs improvement',
      comments_to_chair: '',
      recommendation: 'revision'
    }
  ];

  beforeEach(async () => {
    reviewServiceSpy = jasmine.createSpyObj('ReviewService', [
      'getAll',
      'updateReview',
      'deleteReview'
    ]);

    await TestBed.configureTestingModule({
      imports: [MyReviewsComponent],
      providers: [
        { provide: ReviewService, useValue: reviewServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MyReviewsComponent);
    component = fixture.componentInstance;
  });

  /* =============================
     Component creation
  ============================== */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* =============================
     Load reviews
  ============================== */
  it('should load reviews on init', () => {
    reviewServiceSpy.getAll.and.returnValue(of(mockReviews));

    component.ngOnInit();

    expect(reviewServiceSpy.getAll).toHaveBeenCalled();
    component.reviews$.subscribe(reviews => {
      expect(reviews.length).toBe(2);
    });
  });

  /* =============================
     Toggle actions menu
  ============================== */
  it('should toggle actions menu', () => {
    component.toggleActions(1);
    expect(component.openActionsId).toBe(1);

    component.toggleActions(1);
    expect(component.openActionsId).toBeNull();
  });

  /* =============================
     Start edit
  ============================== */
  it('should start edit mode', () => {
    const review = mockReviews[0];

    component.startEdit(review);

    expect(component.editingReviewId).toBe(1);
    expect(component.editCache.assignment_id).toBe(10);
    expect(component.openActionsId).toBeNull();
  });

  /* =============================
     Cancel edit
  ============================== */
  it('should cancel edit mode', () => {
    component.editingReviewId = 1;

    component.cancelEdit();

    expect(component.editingReviewId).toBeNull();
  });

  /* =============================
     Save edit (success)
  ============================== */
  it('should save edited review', () => {
    reviewServiceSpy.updateReview.and.returnValue(of(mockReviews[0]));
    reviewServiceSpy.getAll.and.returnValue(of(mockReviews));

    component.editCache = { ...mockReviews[0] };
    component.editingReviewId = 1;

    component.saveEdit();

    expect(reviewServiceSpy.updateReview).toHaveBeenCalledWith(
      1,
      component.editCache
    );
  });

  /* =============================
     Save edit (error)
  ============================== */
  it('should handle update error', () => {
    spyOn(window, 'alert');
    reviewServiceSpy.updateReview.and.returnValue(
      throwError(() => new Error('Update failed'))
    );

    component.editCache = { ...mockReviews[0] };
    component.editingReviewId = 1;

    component.saveEdit();

    expect(window.alert).toHaveBeenCalledWith('Update failed');
  });

  /* =============================
     Delete review (success)
  ============================== */
  it('should delete review', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    reviewServiceSpy.deleteReview.and.returnValue(of(void 0));
    reviewServiceSpy.getAll.and.returnValue(of(mockReviews));

    component.delete(1);

    expect(reviewServiceSpy.deleteReview).toHaveBeenCalledWith(1);
  });

  /* =============================
     Delete review (cancel)
  ============================== */
  it('should not delete review if confirm is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.delete(1);

    expect(reviewServiceSpy.deleteReview).not.toHaveBeenCalled();
  });

  /* =============================
     Delete review (error)
  ============================== */
  it('should handle delete error', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    spyOn(window, 'alert');
    reviewServiceSpy.deleteReview.and.returnValue(
      throwError(() => new Error('Delete failed'))
    );

    component.delete(1);

    expect(window.alert).toHaveBeenCalledWith('Delete failed');
  });
});
