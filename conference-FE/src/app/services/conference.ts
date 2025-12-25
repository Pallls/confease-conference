import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Conference {
  conference_id?: number;
  title: string;
  acronym: string;
  start_date: string;
  end_date: string;
  location: string;
  description: string;
  website_url: string;
  submission_deadline: string;
  review_deadline: string;
  rebuttal_deadline: string;
  camera_ready_deadline: string;
  registration_deadline: string;
  late_submission_deadline: string;
  status: string;
  created_by?: number;
  created_at?: string;
}

export interface Event {
  event_id?: number;
  conference_id: number;
  name: string;
  start_time: string;
  end_time: string;
  location: string;
}

export interface Track {
  track_id?: number;
  conference_id: number;
  name: string;
  chair_id: number;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConferenceService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8081/api';

  // ==========================================
  // 1. CONFERENCES API
  // ==========================================

  getAllConferences(): Observable<Conference[]> {
    return this.http.get<Conference[]>(`${this.baseUrl}/conferences`);
  }

  getConferenceById(id: number): Observable<Conference> {
    return this.http.get<Conference>(`${this.baseUrl}/conferences/${id}`);
  }

  createConference(conference: Conference): Observable<Conference> {
    return this.http.post<Conference>(`${this.baseUrl}/conferences`, conference);
  }

  updateConference(id: number, conference: Conference): Observable<Conference> {
    return this.http.put<Conference>(`${this.baseUrl}/conferences/${id}`, conference);
  }

  deleteConference(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/conferences/${id}`);
  }

  // ==========================================
  // 2. EVENTS API
  // ==========================================

  getAllEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.baseUrl}/events`);
  }

  getEventsByConference(conferenceId: number): Observable<Event[]> {
    // Since your EventController doesn't have this endpoint, filter on frontend
    return this.http.get<Event[]>(`${this.baseUrl}/events`);
  }

  getEventById(id: number): Observable<Event> {
    return this.http.get<Event>(`${this.baseUrl}/events/${id}`);
  }

  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(`${this.baseUrl}/events`, event);
  }

  updateEvent(id: number, event: Event): Observable<Event> {
    return this.http.put<Event>(`${this.baseUrl}/events/${id}`, event);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/events/${id}`);
  }

  // ==========================================
  // 3. TRACKS API
  // ==========================================

  getAllTracks(): Observable<Track[]> {
    return this.http.get<Track[]>(`${this.baseUrl}/tracks`);
  }

  getTracksByConference(conferenceId: number): Observable<Track[]> {
    // Since your TrackController doesn't have this endpoint, filter on frontend
    return this.http.get<Track[]>(`${this.baseUrl}/tracks`);
  }

  getTrackById(id: number): Observable<Track> {
    return this.http.get<Track>(`${this.baseUrl}/tracks/${id}`);
  }

  createTrack(track: Track): Observable<Track> {
    return this.http.post<Track>(`${this.baseUrl}/tracks`, track);
  }

  updateTrack(id: number, track: Track): Observable<Track> {
    return this.http.put<Track>(`${this.baseUrl}/tracks/${id}`, track);
  }

  deleteTrack(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/tracks/${id}`);
  }
}