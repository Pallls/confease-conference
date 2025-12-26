import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ConferenceService, Conference, Event, Track } from '../../../services/conference';

@Component({
  selector: 'app-conferences-view',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
      
      <!-- Header -->
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">Conferences (View Only)</h3>
          </div>
        </div>
      </div>

      <!-- Conferences List -->
      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Title</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Acronym</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Location</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Dates</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let conf of conferences" (click)="loadConferenceDetails(conf.conference_id!)" class="cursor-pointer hover:bg-blueGray-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold">{{ conf.title }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ conf.acronym }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ conf.location }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                {{ conf.start_date | date:'shortDate' }} - {{ conf.end_date | date:'shortDate' }}
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                <span class="px-2 py-1 rounded text-white bg-purple-500" 
                  [ngClass]="{'bg-green-500': conf.status === 'active', 'bg-blue-500': conf.status === 'upcoming', 'bg-gray-500': conf.status === 'completed', 'bg-red-500': conf.status === 'cancelled'}">
                  {{ conf.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Conference Details (Read Only) -->
      <div *ngIf="selectedConference" class="p-4 border-t bg-blueGray-50">
        <h4 class="font-semibold text-md text-blueGray-700 mb-3">Conference Details</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="text-xs text-blueGray-600 font-bold mb-1">Description:</p>
            <p class="text-xs text-blueGray-700">{{ selectedConference.description || 'N/A' }}</p>
          </div>
          <div>
            <p class="text-xs text-blueGray-600 font-bold mb-1">Website:</p>
            <a [href]="selectedConference.website_url" target="_blank" class="text-xs text-blue-500 hover:underline">{{ selectedConference.website_url || 'N/A' }}</a>
          </div>
          <div>
            <p class="text-xs text-blueGray-600 font-bold mb-1">Submission Deadline:</p>
            <p class="text-xs text-blueGray-700">{{ selectedConference.submission_deadline | date:'short' }}</p>
          </div>
          <div>
            <p class="text-xs text-blueGray-600 font-bold mb-1">Review Deadline:</p>
            <p class="text-xs text-blueGray-700">{{ selectedConference.review_deadline | date:'short' }}</p>
          </div>
        </div>
      </div>

      <!-- Events & Tracks Section (View Only) -->
      <div *ngIf="selectedConferenceId" class="p-4 border-t">
        
        <!-- Events Section -->
        <div class="mb-6">
          <h4 class="font-semibold text-md text-blueGray-700 mb-3">Events</h4>
          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="bg-blueGray-100">
                  <th class="px-3 py-2 text-left">Name</th>
                  <th class="px-3 py-2 text-left">Location</th>
                  <th class="px-3 py-2 text-left">Start Time</th>
                  <th class="px-3 py-2 text-left">End Time</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let evt of events" class="border-b">
                  <td class="px-3 py-2">{{ evt.name }}</td>
                  <td class="px-3 py-2">{{ evt.location }}</td>
                  <td class="px-3 py-2">{{ evt.start_time | date:'short' }}</td>
                  <td class="px-3 py-2">{{ evt.end_time | date:'short' }}</td>
                </tr>
                <tr *ngIf="events.length === 0">
                  <td colspan="4" class="px-3 py-4 text-center text-gray-500">No events found</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tracks Section -->
        <div>
          <h4 class="font-semibold text-md text-blueGray-700 mb-3">Tracks</h4>
          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="bg-blueGray-100">
                  <th class="px-3 py-2 text-left">Name</th>
                  <th class="px-3 py-2 text-left">Chair ID</th>
                  <th class="px-3 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let trk of tracks" class="border-b">
                  <td class="px-3 py-2">{{ trk.name }}</td>
                  <td class="px-3 py-2">{{ trk.chair_id }}</td>
                  <td class="px-3 py-2">{{ trk.description }}</td>
                </tr>
                <tr *ngIf="tracks.length === 0">
                  <td colspan="3" class="px-3 py-4 text-center text-gray-500">No tracks found</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  `
})
export class ConferencesView {
  private conferenceService = inject(ConferenceService);
  
  conferences: Conference[] = [];
  events: Event[] = [];
  tracks: Track[] = [];
  selectedConference: Conference | null = null;
  selectedConferenceId: number | null = null;

  constructor() {
    this.loadData();
  }

  loadData() {
    this.conferenceService.getAllConferences().subscribe(data => {
      this.conferences = data;
    });
  }

  loadConferenceDetails(conferenceId: number) {
    this.selectedConferenceId = conferenceId;
    this.selectedConference = this.conferences.find(c => c.conference_id === conferenceId) || null;
    
    this.conferenceService.getAllEvents().subscribe(data => {
      this.events = data.filter(e => e.conference_id === conferenceId);
    });
    
    this.conferenceService.getAllTracks().subscribe(data => {
      this.tracks = data.filter(t => t.conference_id === conferenceId);
    });
  }
}