import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-author-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, MatIconModule],
  templateUrl: './author-dashboard.html',
  styleUrls: ['./author-dashboard.css']
})
export class AuthorDashboard {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}