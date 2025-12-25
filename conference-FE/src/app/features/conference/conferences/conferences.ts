import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService, Conference, Event, Track } from '../../../services/conference';

@Component({
  selector: 'app-conferences',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
      
      <!-- Header -->
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">Conference Management</h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">
            <button (click)="showConferenceForm = !showConferenceForm" 
              class="bg-purple-500 text-white active:bg-purple-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150" 
              type="button">
              {{ showConferenceForm ? 'Cancel' : '+ New Conference' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Conference Form -->
      <div *ngIf="showConferenceForm" class="p-4 bg-blueGray-50">
        <form (ngSubmit)="createConference()">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Title *</label>
              <input type="text" [(ngModel)]="newConference.title" name="title" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Acronym *</label>
              <input type="text" [(ngModel)]="newConference.acronym" name="acronym" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Start Date</label>
              <input type="date" [(ngModel)]="newConference.start_date" name="startDate" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">End Date</label>
              <input type="date" [(ngModel)]="newConference.end_date" name="endDate" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Location</label>
              <input type="text" [(ngModel)]="newConference.location" name="location" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Website URL</label>
              <input type="url" [(ngModel)]="newConference.website_url" name="websiteUrl" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div class="md:col-span-2">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Description</label>
              <textarea [(ngModel)]="newConference.description" name="description" rows="3"
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"></textarea>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Submission Deadline</label>
              <input type="date" [(ngModel)]="newConference.submission_deadline" name="submissionDeadline" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Review Deadline</label>
              <input type="date" [(ngModel)]="newConference.review_deadline" name="reviewDeadline" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Status</label>
              <select [(ngModel)]="newConference.status" name="status" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring">
                <option value="active">Active</option>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

          </div>
          <button type="submit" 
            class="mt-4 bg-emerald-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1">
            Save Conference
          </button>
        </form>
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
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Action</th>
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
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                <button (click)="deleteConference(conf.conference_id!); $event.stopPropagation()" 
                  class="text-red-500 font-bold uppercase text-xs px-2 py-1">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Events & Tracks Section -->
      <div *ngIf="selectedConferenceId" class="p-4 border-t">
        
        <!-- Events Section -->
        <div class="mb-6">
          <div class="flex justify-between items-center mb-3">
            <h4 class="font-semibold text-md text-blueGray-700">Events</h4>
            <button (click)="showEventForm = !showEventForm" 
              class="bg-blue-500 text-white text-xs font-bold uppercase px-3 py-1 rounded">
              {{ showEventForm ? 'Cancel' : '+ Add Event' }}
            </button>
          </div>

          <!-- Event Form -->
          <div *ngIf="showEventForm" class="mb-4 p-3 bg-blue-50 rounded">
            <form (ngSubmit)="createEvent()">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold mb-1">Event Name *</label>
                  <input type="text" [(ngModel)]="newEvent.name" name="eventName" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow" required/>
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1">Location</label>
                  <input type="text" [(ngModel)]="newEvent.location" name="eventLocation" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow"/>
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1">Start Time</label>
                  <input type="datetime-local" [(ngModel)]="newEvent.start_time" name="eventStartTime" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow"/>
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1">End Time</label>
                  <input type="datetime-local" [(ngModel)]="newEvent.end_time" name="eventEndTime" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow"/>
                </div>
              </div>
              <button type="submit" class="mt-2 bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded">
                Save Event
              </button>
            </form>
          </div>

          <!-- Events List -->
          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="bg-blueGray-100">
                  <th class="px-3 py-2 text-left">Name</th>
                  <th class="px-3 py-2 text-left">Location</th>
                  <th class="px-3 py-2 text-left">Time</th>
                  <th class="px-3 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let evt of events" class="border-b">
                  <td class="px-3 py-2">{{ evt.name }}</td>
                  <td class="px-3 py-2">{{ evt.location }}</td>
                  <td class="px-3 py-2">{{ evt.start_time | date:'short' }}</td>
                  <td class="px-3 py-2">
                    <button (click)="deleteEvent(evt.event_id!)" class="text-red-500 font-bold">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tracks Section -->
        <div>
          <div class="flex justify-between items-center mb-3">
            <h4 class="font-semibold text-md text-blueGray-700">Tracks</h4>
            <button (click)="showTrackForm = !showTrackForm" 
              class="bg-green-500 text-white text-xs font-bold uppercase px-3 py-1 rounded">
              {{ showTrackForm ? 'Cancel' : '+ Add Track' }}
            </button>
          </div>

          <!-- Track Form -->
          <div *ngIf="showTrackForm" class="mb-4 p-3 bg-green-50 rounded">
            <form (ngSubmit)="createTrack()">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold mb-1">Track Name *</label>
                  <input type="text" [(ngModel)]="newTrack.name" name="trackName" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow" required/>
                </div>
                <div>
                  <label class="block text-xs font-bold mb-1">Chair ID</label>
                  <input type="number" [(ngModel)]="newTrack.chair_id" name="chairId" 
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow"/>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-xs font-bold mb-1">Description</label>
                  <textarea [(ngModel)]="newTrack.description" name="trackDescription" rows="2"
                    class="px-2 py-2 w-full bg-white rounded text-sm border shadow"></textarea>
                </div>
              </div>
              <button type="submit" class="mt-2 bg-green-600 text-white text-xs font-bold px-4 py-2 rounded">
                Save Track
              </button>
            </form>
          </div>

          <!-- Tracks List -->
          <div class="overflow-x-auto">
            <table class="w-full text-xs">
              <thead>
                <tr class="bg-blueGray-100">
                  <th class="px-3 py-2 text-left">Name</th>
                  <th class="px-3 py-2 text-left">Chair ID</th>
                  <th class="px-3 py-2 text-left">Description</th>
                  <th class="px-3 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let trk of tracks" class="border-b">
                  <td class="px-3 py-2">{{ trk.name }}</td>
                  <td class="px-3 py-2">{{ trk.chair_id }}</td>
                  <td class="px-3 py-2">{{ trk.description }}</td>
                  <td class="px-3 py-2">
                    <button (click)="deleteTrack(trk.track_id!)" class="text-red-500 font-bold">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  `,
  styleUrl: './conferences.css',
})
export class Conferences {
  private conferenceService = inject(ConferenceService);
  
  conferences: Conference[] = [];
  events: Event[] = [];
  tracks: Track[] = [];
  
  showConferenceForm = false;
  showEventForm = false;
  showTrackForm = false;
  
  selectedConferenceId: number | null = null;
  
  newConference: Conference = {
    title: '',
    acronym: '',
    start_date: '',
    end_date: '',
    location: '',
    description: '',
    website_url: '',
    submission_deadline: '',
    review_deadline: '',
    rebuttal_deadline: '',
    camera_ready_deadline: '',
    registration_deadline: '',
    late_submission_deadline: '',
    status: 'active'
  };
  
  newEvent: Event = {
    conference_id: 0,
    name: '',
    start_time: '',
    end_time: '',
    location: ''
  };
  
  newTrack: Track = {
    conference_id: 0,
    name: '',
    chair_id: 0,
    description: ''
  };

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
        
        // Get all events and filter by conference_id
        this.conferenceService.getAllEvents().subscribe(data => {
          this.events = data.filter(e => e.conference_id === conferenceId);
        });
        
        // Get all tracks and filter by conference_id
        this.conferenceService.getAllTracks().subscribe(data => {
          this.tracks = data.filter(t => t.conference_id === conferenceId);
        });
      }

   

  createConference() {
    if(this.newConference.title && this.newConference.acronym) {
      this.conferenceService.createConference(this.newConference).subscribe(() => {
        this.loadData();
        this.showConferenceForm = false;
        this.resetConferenceForm();
      });
    } else {
      alert('Please fill in required fields (Title and Acronym)!');
    }
  }

  createEvent() {
    if(this.selectedConferenceId && this.newEvent.name) {
      this.newEvent.conference_id = this.selectedConferenceId;
      this.conferenceService.createEvent(this.newEvent).subscribe(() => {
        this.loadConferenceDetails(this.selectedConferenceId!);
        this.showEventForm = false;
        this.resetEventForm();
      });
    } else {
      alert('Please select a conference and enter event name!');
    }
  }

  createTrack() {
    if(this.selectedConferenceId && this.newTrack.name) {
      this.newTrack.conference_id = this.selectedConferenceId;
      this.conferenceService.createTrack(this.newTrack).subscribe(() => {
        this.loadConferenceDetails(this.selectedConferenceId!);
        this.showTrackForm = false;
        this.resetTrackForm();
      });
    } else {
      alert('Please select a conference and enter track name!');
    }
  }

  deleteConference(id: number) {
    if(confirm('Are you sure you want to delete this conference?')) {
      this.conferenceService.deleteConference(id).subscribe(() => {
        this.loadData();
        if(this.selectedConferenceId === id) {
          this.selectedConferenceId = null;
          this.events = [];
          this.tracks = [];
        }
      });
    }
  }

  deleteEvent(id: number) {
    if(confirm('Are you sure you want to delete this event?')) {
      this.conferenceService.deleteEvent(id).subscribe(() => {
        if(this.selectedConferenceId) {
          this.loadConferenceDetails(this.selectedConferenceId);
        }
      });
    }
  }

  deleteTrack(id: number) {
    if(confirm('Are you sure you want to delete this track?')) {
      this.conferenceService.deleteTrack(id).subscribe(() => {
        if(this.selectedConferenceId) {
          this.loadConferenceDetails(this.selectedConferenceId);
        }
      });
    }
  }

  resetConferenceForm() {
    this.newConference = {
      title: '',
      acronym: '',
      start_date: '',
      end_date: '',
      location: '',
      description: '',
      website_url: '',
      submission_deadline: '',
      review_deadline: '',
      rebuttal_deadline: '',
      camera_ready_deadline: '',
      registration_deadline: '',
      late_submission_deadline: '',
      status: 'active'
    };
  }

  resetEventForm() {
    this.newEvent = {
      conference_id: 0,
      name: '',
      start_time: '',
      end_time: '',
      location: ''
    };
  }

  resetTrackForm() {
    this.newTrack = {
      conference_id: 0,
      name: '',
      chair_id: 0,
      description: ''
    };
  }

  getConferenceName(id: number): string {
    const conf = this.conferences.find(c => c.conference_id === id);
    return conf ? conf.title : 'Unknown Conference';
  }
}