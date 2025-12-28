import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Registration {
  registration_id: number;
  user_id: number;
  conference_id: number;
  registration_type: string;
  early_bird: boolean;
  payment_status: string;
  registered_at: string;
  // Update this section to include email
  user?: {
    first_name: string;
    last_name: string;
    email: string; // Add this line
  };
  conference?: { title: string };
}

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private apiUrl = 'http://localhost:8081/api/registrations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Registration[]> {
    return this.http.get<Registration[]>(this.apiUrl);
  }

  create(registration: any): Observable<Registration> {
    return this.http.post<Registration>(this.apiUrl, registration);
  }

  update(id: number, registration: any): Observable<Registration> {
    return this.http.put<Registration>(`${this.apiUrl}/${id}`, registration);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
