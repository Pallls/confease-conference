import { Routes } from '@angular/router';
import { AdminDashboard } from './features/dashboards/admin-dashboard/admin-dashboard';
import { AuthorDashboard } from './features/dashboards/author-dashboard/author-dashboard';
import { ReviewerDashboard } from './features/dashboards/reviewer-dashboard/reviewer-dashboard';
import { RoomListComponent } from './features/scheduling/room-list/room-list';
import { SessionListComponent } from './features/scheduling/session-list/session-list';
import { ScheduleListComponent } from './features/scheduling/schedule-list/schedule-list';
import { ScoreComponent } from './score/score';
import { ReviewerDashboardComponent } from './features/review/reviewer-dashboard/reviewer-dashboard.component';
import { MyReviewsComponent } from './features/review/my-reviews/my-reviews.component';
import { ReviewFormComponent } from './features/review/review-form/review-form.component';
import { RegistrationListComponent} from './features/registration/registration-list/registration-list';
import { PaymentListComponent} from './features/payment/payment-list/payment-list';
import { Conferences } from './features/conference/conferences/conferences';
import { EventComponent } from './features/conference/event/event';
import { TrackComponent } from './features/conference/track/track';
import { ScoreViewOnlyComponent } from './score/author-score';
import { SessionViewOnlyComponent } from './features/scheduling/session-list/session-view-only';
import { ScheduleViewOnlyComponent } from './features/scheduling/schedule-list/schedule-view-only';
import { RoomViewOnlyComponent } from './features/scheduling/room-list/room-view-only';
import { ConferencesView } from './features/conference/conferences/conference-view-only';
import { EventView } from './features/conference/event/event-view-only';
import { TrackView } from './features/conference/track/track-view-only';


export const routes: Routes = [
  // Admin Routes - Full Access to All Features
  {
    path: 'admin',
    component: AdminDashboard,
    children: [
      // Paper Management
      {
        path: 'all-paper',
        loadComponent: () => import('./features/all-papers/all-papers').then(m => m.AllPapersPage)
      },
      {
        path: 'my-paper',
        loadComponent: () => import('./features/my-paper/my-paper').then(m => m.MyPaperPage)
      },
      {
        path: 'submit-paper',
        loadComponent: () => import('./features/submit-paper/submit-paper').then(m => m.SubmitPaperComponent)
      },
      
      // Review Management
      { path: 'review-dashboard', component: ReviewerDashboardComponent },
      { path: 'my-reviews', component: MyReviewsComponent },
      { path: 'review/:assignmentId', component: ReviewFormComponent },
      
      // Conference Management
      { path: 'conferences', component: Conferences },
      { path: 'events', component: EventComponent },
      { path: 'tracks', component: TrackComponent },
      
      // Scheduling
      { path: 'sessions', component: SessionListComponent },
      { path: 'rooms', component: RoomListComponent },
      { path: 'schedules', component: ScheduleListComponent },
      
      // Scores
      { path: 'scores', component: ScoreComponent },
      
      // Registration & Payment
      { path: 'registration', component: RegistrationListComponent },
      { path: 'payment', component: PaymentListComponent },
      
      { path: '', redirectTo: 'all-paper', pathMatch: 'full' }
    ]
  },

  // Author Routes
  {
    path: 'author',
    component: AuthorDashboard,
    children: [
      {
        path: 'my-paper',
        loadComponent: () => import('./features/my-paper/my-paper').then(m => m.MyPaperPage)
      },
      {
        path: 'submit-paper',
        loadComponent: () => import('./features/submit-paper/submit-paper').then(m => m.SubmitPaperComponent)
      },
      { path: 'conferences', component: ConferencesView },
      { path: 'events', component: EventView },
      { path: 'tracks', component: TrackView },
      { path: 'sessions', component: SessionViewOnlyComponent },
      { path: 'rooms', component: RoomViewOnlyComponent },
      { path: 'schedules', component: ScheduleViewOnlyComponent },
      { path: 'scores', component: ScoreViewOnlyComponent },
      { path: 'registration', component: RegistrationListComponent },
      { path: 'payment', component: PaymentListComponent },
      { path: '', redirectTo: 'my-paper', pathMatch: 'full' }
    ]
  },

  // Reviewer Routes
  {
    path: 'reviewer',
    component: ReviewerDashboard,
    children: [
      { path: 'dashboard', component: ReviewerDashboardComponent },
      { path: 'my-reviews', component: MyReviewsComponent },
      { path: 'review/:assignmentId', component: ReviewFormComponent },
      {
        path: 'all-paper',
        loadComponent: () => import('./features/all-papers/all-papers').then(m => m.AllPapersPage)
      },
      { path: 'scores', component: ScoreComponent },
      { path: 'sessions', component: SessionListComponent },
      { path: 'registration', component: RegistrationListComponent },
      { path: 'payment', component: PaymentListComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Public Routes
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/register/register').then(m => m.RegisterPage)
  },

  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];