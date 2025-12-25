import { Routes } from '@angular/router';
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

export const routes: Routes = [
  
  { path: 'sessions', component: SessionListComponent },
  { path: 'rooms', component: RoomListComponent },
  { path: 'registration',component: RegistrationListComponent},
  { path: 'schedules', component: ScheduleListComponent },
  { path: 'scores', component: ScoreComponent },
  { path: 'dashboard', component: ReviewerDashboardComponent },
  { path: 'my-reviews', component: MyReviewsComponent },
  { path: 'review/:assignmentId', component: ReviewFormComponent },
  { path: 'payment' , component: PaymentListComponent},
  { path: 'conferences', component: Conferences },
  { path: 'events', component: EventComponent },
  { path: 'tracks', component: TrackComponent },
  {
    path: 'all-paper',
    loadComponent: () => import('./features/all-papers/all-papers').then(m => m.AllPapersPage)
  },
  {
    path: 'submit-paper',
    loadComponent: () => import('./features/submit-paper/submit-paper').then(m => m.SubmitPaperComponent)
  },
  {
    path: 'my-paper',
    loadComponent: () => import('./features/my-paper/my-paper').then(m => m.MyPaperPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/register/register').then(m => m.RegisterPage)
  },
  // Default route: Redirect to login on start
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
