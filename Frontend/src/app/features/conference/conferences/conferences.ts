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
            <button (click)="showConferenceForm = !showConferenceForm; isEditMode = false; resetConferenceForm()" 
              class="bg-purple-500 text-white active:bg-purple-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150" 
              type="button">
              {{ showConferenceForm ? 'Cancel' : '+ New Conference' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Conference Form -->
      <div *ngIf="showConferenceForm" class="p-4 bg-blueGray-50">
        <h4 class="font-semibold text-md text-blueGray-700 mb-3">
          {{ isEditMode ? 'Edit Conference' : 'Create New Conference' }}
        </h4>
        <form (ngSubmit)="isEditMode ? updateConference() : createConference()">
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
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
              </select>
            </div>

          </div>
          <div class="flex gap-2 mt-4">
            <button type="submit" 
              class="bg-emerald-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none">
              {{ isEditMode ? 'Update Conference' : 'Save Conference' }}
            </button>
            <button type="button" (click)="showConferenceForm = false; isEditMode = false; resetConferenceForm()"
              class="bg-gray-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none">
              Cancel
            </button>
          </div>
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
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Actions</th>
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
                <button (click)="editConference(conf); $event.stopPropagation()" 
                  class="text-blue-500 font-bold uppercase text-xs px-2 py-1 mr-2 hover:text-blue-700">
                  Edit
                </button>
                <button (click)="deleteConference(conf.conference_id!); $event.stopPropagation()" 
                  class="text-red-500 font-bold uppercase text-xs px-2 py-1 hover:text-red-700">
                  Delete
                </button>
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
            <h4 class="font-semibold text-md text-blueGray-700">Events </h4>
            <span class="text-xs text-gray-500 italic">Manage events in the Events page</span>
          </div>

          <!-- Events List -->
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
                  <td colspan="4" class="px-3 py-4 text-center text-gray-500">No events found for this conference</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tracks Section (View Only) -->
        <div>
          <div class="flex justify-between items-center mb-3">
            <h4 class="font-semibold text-md text-blueGray-700">Tracks (View Only)</h4>
            <span class="text-xs text-gray-500 italic">Manage tracks in the Tracks page</span>
          </div>

          <!-- Tracks List -->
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
                  <td colspan="3" class="px-3 py-4 text-center text-gray-500">No tracks found for this conference</td>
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
  isEditMode = false; // ✅ Track edit mode
  editingConferenceId: number | null = null; // ✅ Track which conference is being edited
  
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
    status: 'upcoming'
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

  // ✅ NEW: Edit conference function
  editConference(conference: Conference) {
    this.isEditMode = true;
    this.showConferenceForm = true;
    this.editingConferenceId = conference.conference_id!;
    this.newConference = { ...conference }; // Copy conference data to form
  }

  // ✅ NEW: Update conference function
  updateConference() {
    if(this.newConference.title && this.newConference.acronym && this.editingConferenceId) {
      this.conferenceService.updateConference(this.editingConferenceId, this.newConference).subscribe(() => {
        this.loadData();
        this.showConferenceForm = false;
        this.isEditMode = false;
        this.editingConferenceId = null;
        this.resetConferenceForm();
      });
    } else {
      alert('Please fill in required fields (Title and Acronym)!');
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
      status: 'upcoming'
    };
    this.editingConferenceId = null;
  }
}