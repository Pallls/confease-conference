import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SchedulingService, Session } from '../../../services/scheduling';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-session-view-only',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
    
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">
              Session Management (View Only)
            </h3>
            <p class="text-sm text-blueGray-500 mt-1">
              👤 {{ userName }} • Author Access
            </p>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="isLoading" class="p-8 text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        <p class="mt-2 text-gray-600">Loading sessions...</p>
      </div>

      <!-- Empty State -->
      <div *ngIf="!isLoading && sessions.length === 0" class="p-8 text-center">
        <div class="text-gray-400 text-5xl mb-4">📅</div>
        <p class="text-gray-600">No sessions available</p>
      </div>

      <!-- Sessions Table (View Only) -->
      <div *ngIf="!isLoading && sessions.length > 0" class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-gray-100 text-gray-600 border-gray-200">
                ID
              </th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-gray-100 text-gray-600 border-gray-200">
                Title
              </th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-gray-100 text-gray-600 border-gray-200">
                Chair ID
              </th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-gray-100 text-gray-600 border-gray-200">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let session of sessions" class="hover:bg-gray-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 border border-gray-200">
                <span class="font-mono bg-gray-100 px-2 py-1 rounded">{{ session.session_id }}</span>
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 border border-gray-200">
                <strong class="text-blueGray-700">{{ session.title }}</strong>
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 border border-gray-200">
                <span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Chair #{{ session.chair_id }}
                </span>
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 border border-gray-200">
                <span class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer Note -->
      <div *ngIf="!isLoading" class="border-t border-gray-200 p-4 bg-gray-50 rounded-b">
        <div class="flex items-center justify-between">
          <p class="text-sm text-gray-600">
            Showing {{ sessions.length }} session{{ sessions.length !== 1 ? 's' : '' }}
          </p>
          <div class="flex items-center space-x-2">
            <span class="text-xs text-gray-500">👁️ View Only Access</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SessionViewOnlyComponent implements OnInit {
  private schedulingService = inject(SchedulingService);
  private authService = inject(AuthService);
  
  sessions: Session[] = [];
  isLoading = false;
  userName = '';

  ngOnInit() {
    this.userName = this.authService.getUserDisplayName();
    this.loadSessions();
  }

  loadSessions() {
    this.isLoading = true;
    this.schedulingService.getSessions().subscribe({
      next: (data) => {
        this.sessions = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading sessions:', error);
        this.isLoading = false;
      }
    });
  }
}