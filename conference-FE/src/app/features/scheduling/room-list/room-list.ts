import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SchedulingService, Room } from '../../../services/scheduling';

@Component({
  selector: 'app-room-list',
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
            <h3 class="font-bold text-xl text-blueGray-700">Room Management</h3>
          </div>
          <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">

            <button (click)="openNewRoom()"
              class="bg-indigo-600 text-white active:bg-indigo-700 active:scale-95 hover:shadow-md hover:bg-indigo-500 font-bold uppercase text-xs px-4 py-2 rounded shadow transition-all duration-200 ease-in-out outline-none focus:outline-none"
              type="button">
              {{ showForm ? 'Cancel' : '+ New Room' }}
            </button>

          </div>
        </div>
      </div>

      <div *ngIf="showForm" class="form-enter p-6 bg-blueGray-50 border-b border-blueGray-100">
        <form (ngSubmit)="saveRoom()">
          <h6 class="text-blueGray-500 text-sm mt-1 mb-4 font-bold uppercase tracking-wide">
            {{ newRoom.room_id ? 'Edit Room Details' : 'New Room Information' }}
          </h6>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Room Name</label>
              <input type="text" [(ngModel)]="newRoom.name" name="name" placeholder="e.g. Hall A"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full transition-all duration-200"/>
            </div>
            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Location</label>
              <input type="text" [(ngModel)]="newRoom.location" name="location" placeholder="e.g. Building 1"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full transition-all duration-200"/>
            </div>
            <div class="relative w-full mb-3">
              <label class="block uppercase text-blueGray-600 text-xs font-bold mb-2">Capacity</label>
              <input type="number" [(ngModel)]="newRoom.capacity" name="capacity" placeholder="e.g. 50"
                class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full transition-all duration-200"/>
            </div>
          </div>

          <div class="mt-4">
             <button type="submit"
              class="bg-emerald-500 text-white active:bg-emerald-600 active:scale-95 hover:shadow-lg font-bold uppercase text-sm px-6 py-3 rounded shadow transition-all duration-200 ease-in-out mr-4">
              {{ newRoom.room_id ? 'Update Room' : 'Save Room' }}
            </button>
          </div>
        </form>
      </div>

      <div class="block w-full overflow-x-auto">
        <table class="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Name</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Location</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Capacity</th>
              <th class="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left bg-blueGray-50 text-blueGray-500 border-blueGray-100">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let room of rooms" class="transition-colors duration-200 hover:bg-indigo-50">
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 font-bold text-blueGray-700">{{ room.name }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">{{ room.location }}</td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                 <span class="px-2 py-1 rounded bg-blueGray-100 text-blueGray-700 font-bold text-xs">{{ room.capacity }}</span>
              </td>
              <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">

                <button (click)="editRoom(room)"
                  class="bg-lightBlue-500 text-white active:bg-lightBlue-600 active:scale-95 font-bold uppercase text-xs px-3 py-1 rounded outline-none focus:outline-none mr-2 mb-1 shadow hover:shadow-md transition-all duration-150">
                  Edit
                </button>

                <button (click)="deleteRoom(room.room_id!)"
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
export class RoomListComponent {
  private schedulingService = inject(SchedulingService);

  rooms: Room[] = [];
  showForm = false;

 
  newRoom: Room = { name: '', location: '', capacity: NaN };

  constructor() {
    this.loadRooms();
  }

  loadRooms() {
    this.schedulingService.getRooms().subscribe(data => {
      this.rooms = data;
    });
  }

  openNewRoom() {
    if (this.showForm) {
      this.showForm = false;
      this.resetForm();
    } else {
      this.resetForm();
      this.showForm = true;
    }
  }

  editRoom(room: Room) {
    this.newRoom = { ...room };
    this.showForm = true;
  }

  resetForm() {
    this.newRoom = { name: '', location: '', capacity: NaN };
  }

  saveRoom() {
    
    if (!this.newRoom.name) {
      alert("Room Name is required!");
      return;
    }
    if (isNaN(this.newRoom.capacity) || this.newRoom.capacity < 0) {
      alert("Capacity must be a valid positive number!");
      return;
    }

    
    if (this.newRoom.room_id) {
      
      this.schedulingService.updateRoom(this.newRoom.room_id, this.newRoom).subscribe(() => {
        this.finishSave();
      });
    } else {
      
      this.schedulingService.createRoom(this.newRoom).subscribe(() => {
        this.finishSave();
      });
    }
  }

  finishSave() {
    this.loadRooms();
    this.showForm = false;
    this.resetForm();
  }

  deleteRoom(id: number) {
    if(confirm('Are you sure?')) {
      this.schedulingService.deleteRoom(id).subscribe(() => {
        this.loadRooms();
      });
    }
  }
}