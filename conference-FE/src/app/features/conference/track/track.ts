import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService, Track } from '../../../services/conference';

@Component({
  selector: 'app-track',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">
      
      <div class="rounded-t mb-0 px-4 py-3 border-0">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-semibold text-lg text-blueGray-700">Tracks Management</h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">
            <button (click)="showForm = !showForm" 
              type="button"
              class="bg-purple-500 text-white active:bg-purple-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150">
              {{ showForm ? 'Cancel' : '+ New Track' }}
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="showForm" class="p-4 bg-blueGray-50">
        <h4 class="font-semibold text-md text-blueGray-700 mb-3">
          {{ isEditing ? 'Edit Track' : 'Create New Track' }}
        </h4>
        <form (ngSubmit)="saveTrack()">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Track Name *</label>
              <input type="text" [(ngModel)]="newTrack.name" name="name" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Conference ID *</label>
              <input type="number" [(ngModel)]="newTrack.conference_id" name="conferenceId" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring" required/>
            </div>

            <div>
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Chair ID</label>
              <input type="number" [(ngModel)]="newTrack.chair_id" name="chairId" 
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"/>
            </div>

            <div class="md:col-span-2">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Description</label>
              <textarea [(ngModel)]="newTrack.description" name="description" rows="3"
                class="px-3 py-3 w-full bg-white rounded text-sm border-0 shadow focus:ring"></textarea>
            </div>

          </div>
          <div class="flex gap-2 mt-4">
            <button type="submit" class="bg-emerald-500 text-white font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none">
              {{ isEditing ? 'Update Track' : 'Save Track' }}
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
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Chair ID</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Description</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let trk of tracks">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold">{{ trk.name }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ trk.conference_id }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ trk.chair_id }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ trk.description }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                <button (click)="editTrack(trk)" class="text-blue-500 hover:text-blue-600 font-bold uppercase text-xs px-2 py-1 mr-2">Edit</button>
                <button (click)="deleteTrack(trk.track_id!)" class="text-red-500 hover:text-red-600 font-bold uppercase text-xs px-2 py-1">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class TrackComponent {
  private conferenceService = inject(ConferenceService);
  
  tracks: Track[] = [];
  showForm = false;
  isEditing = false;
  editingId: number | null = null;
  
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
    this.conferenceService.getAllTracks().subscribe(data => {
      this.tracks = data;
    });
  }

  saveTrack() {
    if(this.newTrack.name && this.newTrack.conference_id) {
      if(this.isEditing && this.editingId) {
        this.conferenceService.updateTrack(this.editingId, this.newTrack).subscribe(() => {
          this.loadData();
          this.cancelEdit();
        });
      } else {
        this.conferenceService.createTrack(this.newTrack).subscribe(() => {
          this.loadData();
          this.showForm = false;
          this.resetForm();
        });
      }
    } else {
      alert('Please fill in Track Name and Conference ID!');
    }
  }

  editTrack(track: Track) {
    this.isEditing = true;
    this.editingId = track.track_id!;
    this.newTrack = { ...track };
    this.showForm = true;
  }

  cancelEdit() {
    this.isEditing = false;
    this.editingId = null;
    this.showForm = false;
    this.resetForm();
  }

  deleteTrack(id: number) {
    if(confirm('Are you sure you want to delete this track?')) {
      this.conferenceService.deleteTrack(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  resetForm() {
    this.isEditing = false;
    this.editingId = null;
    this.newTrack = {
      conference_id: 0,
      name: '',
      chair_id: 0,
      description: ''
    };
  }
}