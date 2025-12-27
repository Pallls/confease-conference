import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RegistrationService, Registration } from '../../../services/registration';

@Component({
  selector: 'app-registration-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration-list.html',
  styleUrls: ['./registration-list.css']
})
export class RegistrationListComponent implements OnInit {
  registrations: Registration[] = [];
  users: any[] = [];
  conferences: any[] = [];
  form: FormGroup;
  editingId: number | null = null;

  constructor(
    private registrationService: RegistrationService,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      user_id: ['', Validators.required],
      conference_id: ['', Validators.required],
      registration_type: ['', Validators.required],
      early_bird: [false],
      payment_status: ['UNPAID']
    });
  }

  ngOnInit(): void {
    this.loadRegistrations();
    this.loadUsers();
    this.loadConferences();
  }

  loadRegistrations(): void {
    this.registrationService.getAll().subscribe(data => this.registrations = data);
  }

  loadUsers(): void {
    // UPDATED URL HERE
    this.http.get<any[]>('http://localhost:8081/users').subscribe({
      next: (data) => {
        console.log('Users received:', data);
        this.users = data;
      },
      error: (err) => console.error('Error fetching users:', err)
    });
  }

  loadConferences(): void {
    this.http.get<any[]>('http://localhost:8081/api/conferences').subscribe(data => this.conferences = data);
  }

  submit(): void {
    if (this.editingId) {
      this.registrationService.update(this.editingId, this.form.value).subscribe(() => {
        this.resetForm();
        this.loadRegistrations();
      });
    } else {
      this.registrationService.create(this.form.value).subscribe(() => {
        this.resetForm();
        this.loadRegistrations();
      });
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({ payment_status: 'UNPAID', early_bird: false });
  }

  edit(reg: Registration): void {
    this.editingId = reg.id!;
    this.form.patchValue(reg);
  }

  delete(id: number): void {
    if(confirm('Are you sure?')) {
      this.registrationService.delete(id).subscribe(() => this.loadRegistrations());
    }
  }
}
