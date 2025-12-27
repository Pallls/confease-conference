import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-submit-paper',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './submit-paper.html',
  styleUrls: ['./submit-paper.css']
})
export class SubmitPaperComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  userName: string = 'User';
  tracks: any[] = [];
  isEditMode = false;
  paperId: number | null = null;
  selectedFile: File | null = null;
  isAdminRoute = false;
  isChairRoute = false; // ✅ Add Chair detection

  paper: any = {
    title: '',
    abstractText: '',
    track_id: null,
    submitted_by: 0
  };

  ngOnInit() {
    // ✅ Detect current route context
    this.isAdminRoute = this.router.url.startsWith('/admin');
    this.isChairRoute = this.router.url.startsWith('/chair');
    
    this.userName = localStorage.getItem('email') || 'User';
    const userId = localStorage.getItem('user_id');
    
    if (userId) {
      this.paper.submitted_by = Number(userId);
      console.log('User ID loaded from localStorage:', this.paper.submitted_by);
    } else {
      console.error('❌ No user_id found in localStorage!');
      alert('Session expired. Please log in again.');
      this.router.navigate(['/login']);
      return;
    }

    this.loadTracks();

    this.route.queryParams.subscribe(params => {
      if (params['edit']) {
        this.isEditMode = true;
        this.paperId = Number(params['edit']);
        this.loadPaperForEdit(this.paperId);
      }
    });
  }

  loadTracks() {
    this.http.get<any[]>('http://localhost:8081/api/tracks').subscribe({
      next: (data) => {
        console.log('=== TRACK LOADING DEBUG ===');
        console.log('Raw API Response:', data);
        console.log('Number of tracks:', data.length);
        
        this.tracks = data;

        this.tracks.forEach(track => {
          console.log(`Track ID: ${track.track_id}, Name: ${track.name}`);
        });

        if (this.tracks.length > 0 && !this.isEditMode) {
          this.paper.track_id = this.tracks[0].track_id;
          console.log('Auto-selected track_id:', this.paper.track_id);
        } else {
          console.warn('No tracks available or in edit mode');
        }
      },
      error: (err) => {
        console.error('Track load failed:', err);
        alert('Failed to load tracks. Please refresh the page.');
      }
    });
  }

  loadPaperForEdit(id: number) {
    this.http.get<any>(`http://localhost:8081/api/papers/${id}`).subscribe({
      next: (data) => {
        this.paper.title = data.title;
        this.paper.abstractText = data.abstractText;
        this.paper.track_id = data.track_id;
        this.paper.submitted_by = data.submitted_by;
        console.log('Paper loaded for edit:', this.paper);
      },
      error: () => alert('Error loading paper details.')
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      this.selectedFile = file;
      console.log('File selected:', file.name, 'Size:', file.size, 'bytes');
    } else {
      alert('Please select a valid PDF file.');
      event.target.value = '';
    }
  }

  onTrackChange() {
    console.log('Track changed to:', this.paper.track_id, 'Type:', typeof this.paper.track_id);
    
    const selectedTrack = this.tracks.find(t => Number(t.track_id) === Number(this.paper.track_id));
    if (selectedTrack) {
      console.log('Selected track:', selectedTrack);
    } else {
      console.warn('Track not found!');
    }
  }

  onSubmit() {
    console.log('=== SUBMISSION DEBUG ===');
    console.log('paper.track_id TYPE:', typeof this.paper.track_id);
    console.log('paper.track_id VALUE:', this.paper.track_id);
    console.log('Paper title:', this.paper.title);
    console.log('Submitted by:', this.paper.submitted_by);
    console.log('Selected file:', this.selectedFile?.name);

    if (!this.selectedFile && !this.isEditMode) {
      alert('Please select a PDF file to upload.');
      return;
    }

    if (!this.paper.track_id) {
      alert('Please select a track.');
      return;
    }

    const trackId = Number(this.paper.track_id);
    console.log('Converted track_id TYPE:', typeof trackId);
    console.log('Converted track_id VALUE:', trackId);

    const trackExists = this.tracks.find(t => {
      console.log(`Comparing: t.track_id=${t.track_id} (${typeof t.track_id}) with trackId=${trackId} (${typeof trackId})`);
      return Number(t.track_id) === trackId;
    });
    
    console.log('Track exists?', trackExists);
    console.log('Available tracks:', this.tracks);

    if (!trackExists) {
      console.error('Selected track_id not found in tracks array!');
      alert(`Invalid track selected. Track ID ${trackId} does not exist.`);
      return;
    }

    const formData = new FormData();
    formData.append('title', this.paper.title);
    formData.append('abstractText', this.paper.abstractText);
    formData.append('track_id', trackId.toString());
    formData.append('submitted_by', this.paper.submitted_by.toString());

    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    console.log('FormData contents:');
    formData.forEach((value, key) => {
      console.log(`${key}:`, value, `(${typeof value})`);
    });

    const url = this.isEditMode
      ? `http://localhost:8081/api/papers/${this.paperId}`
      : `http://localhost:8081/api/papers`;

    const request = this.isEditMode
      ? this.http.put(url, formData)
      : this.http.post(url, formData);

    request.subscribe({
      next: () => {
        console.log('✅ Paper submitted successfully!');
        alert(this.isEditMode ? 'Paper updated successfully!' : 'Paper submitted successfully!');
        // ✅ Navigate based on context (Admin, Chair, or Author)
        if (this.isAdminRoute) {
          this.router.navigate(['/admin/my-paper']);
        } else if (this.isChairRoute) {
          this.router.navigate(['/chair/my-paper']);
        } else {
          this.router.navigate(['/author/my-paper']);
        }
      },
      error: (err) => {
        console.error('❌ Submission failed:', err);
        console.error('Error details:', err.error);
        
        const errorMsg = err.error?.error || err.error?.message || err.message || 'Unknown error';
        alert(`Submission failed: ${errorMsg}`);
      }
    });
  }

  // ✅ Navigate based on context (Admin, Chair, or Author)
  navigateToDashboard() {
    if (this.isAdminRoute) {
      this.router.navigate(['/admin/my-paper']);
    } else if (this.isChairRoute) {
      this.router.navigate(['/chair/my-paper']);
    } else {
      this.router.navigate(['/author/my-paper']);
    }
  }
}