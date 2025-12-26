import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-reviewer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, MatIconModule],
  templateUrl: './reviewer-dashboard.html',
  styleUrls: ['./reviewer-dashboard.css']
})
export class ReviewerDashboard {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}