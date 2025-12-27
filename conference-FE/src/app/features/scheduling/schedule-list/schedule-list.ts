import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SchedulingService, Schedule, Room, Session } from '../../../services/scheduling';

@Component({
  selector: 'app-schedule-list',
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
            <h3 class="font-bold text-xl text-blueGray-700">Master Schedule</h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">

            <button (click)="openNewSchedule()"
              class="bg-purple-600 text-white active:bg-purple-700 active:scale-95 hover:shadow-md hover:bg-purple-500 font-bold uppercase text-xs px-4 py-2 rounded shadow transition-all duration-200 ease-in-out outline-none focus:outline-none"
              type="button">
              {{ showForm ? 'Cancel' : '+ Schedule Event' }}
            </button>

          </div>
        </div>
      </div>

      <div *ngIf="showForm" class="form-enter p-6 bg-blueGray-50 border-b border-blueGray-100">
        <form (ngSubmit)="saveSchedule()">

          <h6 class="text-blueGray-500 text-sm mt-1 mb-4 font-bold uppercase tracking-wide">
            {{ newSchedule.schedule_id ? 'Edit Schedule' : 'New Event Details' }}
          </h6>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Session</label>
              <select [(ngModel)]="newSchedule.session_id" name="sessionId"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-purple-500 w-full transition-all duration-200">
                <option [ngValue]="0" disabled>Select a Session...</option>
                <option *ngFor="let s of sessions" [value]="s.session_id">{{ s.title }}</option>
              </select>
            </div>

            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Room</label>
              <select [(ngModel)]="newSchedule.room_id" name="roomId"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-purple-500 w-full transition-all duration-200">
                <option [ngValue]="0" disabled>Select a Room...</option>
                <option *ngFor="let r of rooms" [value]="r.room_id">{{ r.name }}</option>
              </select>
            </div>

            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Start Time</label>
              <input type="datetime-local" [(ngModel)]="newSchedule.start_time" name="startTime"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-purple-500 w-full transition-all duration-200"/>
            </div>

            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">End Time</label>
              <input type="datetime-local" [(ngModel)]="newSchedule.end_time" name="endTime"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-purple-500 w-full transition-all duration-200"/>
            </div>

          </div>

          <div class="mt-4">
             <button type="submit"
              class="bg-emerald-500 text-white active:bg-emerald-600 active:scale-95 hover:shadow-lg font-bold uppercase text-sm px-6 py-3 rounded shadow transition-all duration-200 ease-in-out mr-4">
              {{ newSchedule.schedule_id ? 'Update Schedule' : 'Save Schedule' }}
            </button>
          </div>
        </form>
      </div>

      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Session</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Room</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Time</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let sch of schedules" class="transition-colors duration-200 hover:bg-purple-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold text-blueGray-700">{{ getSessionTitle(sch.session_id) }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ getRoomName(sch.room_id) }}</td>

              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                 {{ formatDisplayTime(sch.start_time) }} <br>
                 <span class="text-blueGray-400 text-xs font-bold uppercase">to</span> <br>
                 {{ formatDisplayTime(sch.end_time) }}
              </td>

              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">

                <button (click)="editSchedule(sch)"
                  class="bg-lightBlue-500 text-white active:bg-lightBlue-600 active:scale-95 font-bold uppercase text-xs px-3 py-1 rounded outline-none focus:outline-none mr-2 mb-1 shadow hover:shadow-md transition-all duration-150">
                  Edit
                </button>

                <button (click)="deleteSchedule(sch.schedule_id!)"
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
export class ScheduleListComponent {
  private schedulingService = inject(SchedulingService);

  schedules: Schedule[] = [];
  sessions: Session[] = [];
  rooms: Room[] = [];

  showForm = false;

  newSchedule: Schedule = {
    session_id: 0,
    room_id: 0,
    start_time: '',
    end_time: ''
  };

  constructor() {
    this.loadData();
  }

  loadData() {
    this.schedulingService.getSchedules().subscribe(data => this.schedules = data);
    this.schedulingService.getSessions().subscribe(data => this.sessions = data);
    this.schedulingService.getRooms().subscribe(data => this.rooms = data);
  }

  openNewSchedule() {
    if (this.showForm) {
      this.showForm = false;
      this.resetForm();
    } else {
      this.resetForm();
      this.showForm = true;
    }
  }


  private formatForInput(dateStr: string): string {
    if (!dateStr) return '';
    return dateStr.substring(0, 16); 
  }


  formatDisplayTime(dateStr: string): string {
    if (!dateStr) return '';
    const [datePart, timePart] = dateStr.split('T');
    const [year, month, day] = datePart.split('-');
    const [hour, minute] = timePart.split(':');

    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12;

    return `${day}/${month}/${year}, ${h}:${minute} ${ampm}`;
  }

  editSchedule(schedule: Schedule) {
    this.newSchedule = {
      ...schedule,
      start_time: this.formatForInput(schedule.start_time),
      end_time: this.formatForInput(schedule.end_time)
    };
    this.showForm = true;
  }

  resetForm() {
    this.newSchedule = { session_id: 0, room_id: 0, start_time: '', end_time: '' };
  }

  saveSchedule() {
    if (this.newSchedule.session_id === 0 || this.newSchedule.room_id === 0) {
      alert("Please select a Session and a Room!");
      return;
    }
    if (!this.newSchedule.start_time || !this.newSchedule.end_time) {
      alert("Please select both Start and End times!");
      return;
    }


    let payload = { ...this.newSchedule };
    if (payload.start_time.length === 16) payload.start_time += ':00';
    if (payload.end_time.length === 16) payload.end_time += ':00';

    if (this.newSchedule.schedule_id) {
      this.schedulingService.updateSchedule(this.newSchedule.schedule_id, payload).subscribe(() => {
        this.finishSave();
      });
    } else {
      this.schedulingService.createSchedule(payload).subscribe(() => {
        this.finishSave();
      });
    }
  }

  finishSave() {
    this.loadData();
    this.showForm = false;
    this.resetForm();
  }

  deleteSchedule(id: number) {
    if(confirm('Are you sure?')) {
      this.schedulingService.deleteSchedule(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  getSessionTitle(id: number): string {
    const s = this.sessions.find(x => x.session_id === id);
    return s ? s.title : 'Unknown Session';
  }

  getRoomName(id: number): string {
    const r = this.rooms.find(x => x.room_id === id);
    return r ? r.name : 'Unknown Room';
  }
}