import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-chair-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, MatIconModule],
  templateUrl: './chair-dashboard.html',
  styleUrls: ['./chair-dashboard.css']
})
export class ChairDashboard {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}