import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ConferenceService, Event } from '../../../services/conference';

@Component({
  selector: 'app-event-view',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
      
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">Events (View Only)</h3>
          </div>
        </div>
      </div>

      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Name</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Conference ID</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Location</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Start Time</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">End Time</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let evt of events" class="hover:bg-blueGray-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold">{{ evt.name }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.conference_id }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.location }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.start_time | date:'short' }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.end_time | date:'short' }}</td>
            </tr>
            <tr *ngIf="events.length === 0">
              <td colspan="5" class="border-t-0 px-6 align-middle text-center py-4 text-gray-500">No events found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class EventView {
  private conferenceService = inject(ConferenceService);
  
  events: Event[] = [];

  constructor() {
    this.loadData();
  }

  loadData() {
    this.conferenceService.getAllEvents().subscribe(data => {
      this.events = data;
    });
  }
}