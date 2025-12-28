import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService, Event } from '../../../services/conference';

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
      
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">Events Management</h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">
            <button (click)="showForm = !showForm" 
              type="button"
              class="bg-purple-500 text-white active:bg-purple-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150">
              {{ showForm ? 'Cancel' : '+ New Event' }}
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="showForm" class="p-4 bg-blueGray-50">
        <h4 class="font-semibold text-md text-blueGray-700 mb-3">
          {{ isEditing ? 'Edit Event' : 'Create New Event' }}
        </h4>
        <form (ngSubmit)="saveEvent()">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Event Name *</label>
              <input type="text" [(ngModel)]="newEvent.name" name="name" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Conference ID *</label>
              <input type="number" [(ngModel)]="newEvent.conference_id" name="conferenceId" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Location</label>
              <input type="text" [(ngModel)]="newEvent.location" name="location" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Start Time</label>
              <input type="datetime-local" [(ngModel)]="newEvent.start_time" name="startTime" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">End Time</label>
              <input type="datetime-local" [(ngModel)]="newEvent.end_time" name="endTime" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

          </div>
          <div class="flex gap-2 mt-4">
            <button type="submit" class="bg-emerald-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none">
              {{ isEditing ? 'Update Event' : 'Save Event' }}
            </button>
            <button type="button" (click)="cancelEdit()" class="bg-gray-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none">
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Name</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Conference ID</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Location</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Time</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let evt of events">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold">{{ evt.name }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.conference_id }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ evt.location }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                {{ evt.start_time | date:'short' }} - {{ evt.end_time | date:'shortTime' }}
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                <button (click)="editEvent(evt)" class="text-blue-500 hover:text-blue-600 font-bold uppercase text-xs px-2 py-1 mr-2">Edit</button>
                <button (click)="deleteEvent(evt.event_id!)" class="text-red-500 hover:text-red-600 font-bold uppercase text-xs px-2 py-1">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class EventComponent {
  private conferenceService = inject(ConferenceService);
  
  events: Event[] = [];
  showForm = false;
  isEditing = false;
  editingId: number | null = null;
  
  newEvent: Event = {
    conference_id: 0,
    name: '',
    start_time: '',
    end_time: '',
    location: ''
  };

  constructor() {
    this.loadData();
  }

  loadData() {
    this.conferenceService.getAllEvents().subscribe(data => {
      this.events = data;
    });
  }

  saveEvent() {
    if(this.newEvent.name && this.newEvent.conference_id) {
      if(this.isEditing && this.editingId) {
        this.conferenceService.updateEvent(this.editingId, this.newEvent).subscribe(() => {
          this.loadData();
          this.cancelEdit();
        });
      } else {
        this.conferenceService.createEvent(this.newEvent).subscribe(() => {
          this.loadData();
          this.showForm = false;
          this.resetForm();
        });
      }
    } else {
      alert('Please fill in Event Name and Conference ID!');
    }
  }

  editEvent(event: Event) {
    this.isEditing = true;
    this.editingId = event.event_id!;
    this.newEvent = { ...event };
    this.showForm = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.editingId = null;
    this.showForm = false;
    this.resetForm();
  }

  deleteEvent(id: number) {
    if(confirm('Are you sure you want to delete this event?')) {
      this.conferenceService.deleteEvent(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  resetForm() {
    this.isEditing = false;
    this.editingId = null;
    this.newEvent = {
      conference_id: 0,
      name: '',
      start_time: '',
      end_time: '',
      location: ''
    };
  }
}