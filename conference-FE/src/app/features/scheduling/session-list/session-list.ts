import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SchedulingService, Session } from '../../../services/scheduling';

@Component({
  selector: 'app-session-list',
  standalone: true,
  imports: [CommonModule, FormsModule],

  styles: [`
    .form-enter { animation: slideDown 0.3s ease-out forwards; }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
  template: `
    <div class="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-xl rounded-lg bg-white border-0">

      <div class="rounded-t mb-0 px-6 py-6 border-b border-blueGray-200">
        <div class="flex flex-wrap items-center">
          <div class="relative w-full px-4 max-w-full flex-grow flex-1">
            <h3 class="font-bold text-xl text-blueGray-700">
              Session Management
            </h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">

            <button (click)="openNewSession()"
              class="bg-red-500 text-white active:bg-red-600 active:scale-95 hover:shadow-md hover:bg-red-600 font-bold uppercase text-xs px-4 py-2 rounded shadow transition-all duration-200 ease-in-out outline-none focus:outline-none"
              type="button">
              {{ showForm ? 'Cancel' : '+ New Session' }}
            </button>

          </div>
        </div>
      </div>

      <div *ngIf="showForm" class="form-enter p-6 bg-blueGray-50 border-b border-blueGray-100">
        <form (ngSubmit)="saveSession()">

          <h6 class="text-blueGray-500 text-sm mt-1 mb-4 font-bold uppercase tracking-wide">
            {{ newSession.session_id ? 'Edit Session' : 'New Session Details' }}
          </h6>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Title</label>
              <input type="text" [(ngModel)]="newSession.title" name="title" placeholder="Session Title"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-red-500 w-full transition-all duration-200"/>
            </div>

            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Chair ID</label>
              <input type="number" [(ngModel)]="newSession.chair_id" name="chairId" placeholder="Chair ID"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-red-500 w-full transition-all duration-200"/>
            </div>
          </div>

          <div class="mt-4">
             <button type="submit"
              class="bg-emerald-500 text-white active:bg-emerald-600 active:scale-95 hover:shadow-lg font-bold uppercase text-sm px-6 py-3 rounded shadow transition-all duration-200 ease-in-out mr-4">
              {{ newSession.session_id ? 'Update Session' : 'Save Session' }}
            </button>
          </div>
        </form>
      </div>

      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">ID</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Title</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Chair ID</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let session of sessions" class="transition-colors duration-200 hover:bg-red-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ session.session_id }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold text-blueGray-700">{{ session.title }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                 <span class="px-2 py-1 rounded bg-blueGray-100 text-blueGray-700 font-bold text-xs">{{ session.chair_id }}</span>
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">

                <button (click)="editSession(session)"
                  class="bg-lightBlue-500 text-white active:bg-lightBlue-600 active:scale-95 font-bold uppercase text-xs px-3 py-1 rounded outline-none focus:outline-none mr-2 mb-1 shadow hover:shadow-md transition-all duration-150">
                  Edit
                </button>

                <button (click)="deleteSession(session.session_id!)"
                  class="bg-red-500 text-white active:bg-red-600 active:scale-95 font-bold uppercase text-xs px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 shadow hover:shadow-md transition-all duration-150">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class SessionListComponent {
  private schedulingService = inject(SchedulingService);

  sessions: Session[] = [];
  showForm = false;
  newSession: Session = { title: '', chair_id: undefined };

  constructor() {
    this.loadSessions();
  }

  loadSessions() {
    this.schedulingService.getSessions().subscribe(data => {
      this.sessions = data;
    });
  }

  openNewSession() {
    if (this.showForm) {
      this.showForm = false;
      this.resetForm();
    } else {
      this.resetForm();
      this.showForm = true;
    }
  }

  editSession(session: Session) {
    this.newSession = { ...session }; 
    this.showForm = true;
  }

  resetForm() {
    this.newSession = { title: '', chair_id: undefined };
  }

  saveSession() {
   
    if (!this.newSession.title) {
      alert("Session Title is required!");
      return;
    }

    
    if (this.newSession.chair_id === undefined || this.newSession.chair_id === null) {
      alert("Chair ID is required!");
      return;
    }
    if (this.newSession.chair_id < 0) {
      alert("Chair ID cannot be negative!");
      return;
    }


    if (this.newSession.session_id) {
     
      this.schedulingService.updateSession(this.newSession.session_id, this.newSession).subscribe(() => {
        this.finishSave();
      });
    } else {

      this.schedulingService.createSession(this.newSession).subscribe(() => {
        this.finishSave();
      });
    }
  }

  finishSave() {
    this.loadSessions();
    this.showForm = false;
    this.resetForm();
  }

  deleteSession(id: number) {
    if(confirm('Are you sure you want to delete this session?')) {
      this.schedulingService.deleteSession(id).subscribe(() => {
        this.loadSessions();
      });
    }
  }
}