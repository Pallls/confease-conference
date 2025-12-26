import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export type UserRole = 'Admin' | 'Chair' | 'Reviewer' | 'Author';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8081/users';

  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const userName = localStorage.getItem('user_name');
      const userRoles = this.getStoredRoles();
      
      if (userName && userRoles.length > 0) {
        this.currentUserSubject.next({
          name: userName,
          roles: userRoles
        });
      }
    }
  }

  // Get stored roles from localStorage
  private getStoredRoles(): UserRole[] {
    if (isPlatformBrowser(this.platformId)) {
      const rolesJson = localStorage.getItem('user_role_names');
      return rolesJson ? JSON.parse(rolesJson) : [];
    }
    return [];
  }

  // Get stored role IDs
  private getStoredRoleIds(): number[] {
    if (isPlatformBrowser(this.platformId)) {
      const idsJson = localStorage.getItem('user_role_ids');
      return idsJson ? JSON.parse(idsJson) : [];
    }
    return [];
  }

  register(userData: any): Observable<any> {
    return this.http.post<any>(this.API_URL, userData);
  }

  login(credentials: { email: string; password_hash: string }): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/login`, credentials).pipe(
      tap(user => {
        this.handleAuthSuccess(user);
      })
    );
  }

  private handleAuthSuccess(user: any) {
    if (isPlatformBrowser(this.platformId)) {
      // Get stored roles (they should be stored by login component)
      const userRoles = this.getStoredRoles();
      const userRoleIds = this.getStoredRoleIds();
      
      const userData = {
        user_id: user.user_id || localStorage.getItem('user_id'),
        email: user.email || localStorage.getItem('email'),
        first_name: user.first_name || localStorage.getItem('user_name'),
        roles: userRoles,
        role_ids: userRoleIds
      };
      
      this.currentUserSubject.next(userData);
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user_name');
      localStorage.removeItem('email');
      localStorage.removeItem('user_id');
      localStorage.removeItem('user_roles');
      localStorage.removeItem('user_role_ids');
      localStorage.removeItem('user_role_names');
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  get isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('user_id');
    }
    return false;
  }

  // ================= Role-based Permission Methods =================
  
  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  // Get user's roles
  getUserRoles(): UserRole[] {
    return this.getStoredRoles();
  }

  // Get user's role IDs
  getUserRoleIds(): number[] {
    return this.getStoredRoleIds();
  }

  // Check if user has a specific role
  hasRole(roleName: UserRole): boolean {
    const roles = this.getUserRoles();
    return roles.includes(roleName);
  }

  // Check if user has any of the specified roles
  hasAnyRole(roleNames: UserRole[]): boolean {
    const userRoles = this.getUserRoles();
    return userRoles.some(role => roleNames.includes(role));
  }

  // Check if user has a specific role by ID
  hasRoleId(roleId: number): boolean {
    const roleIds = this.getUserRoleIds();
    return roleIds.includes(roleId);
  }

  // Permission checks for score component
  canEditScores(): boolean {
    // Admin (1), Chair (2), Reviewer (3) can edit
    const roleIds = this.getUserRoleIds();
    return roleIds.includes(1) || roleIds.includes(2) || roleIds.includes(3);
  }

  canDeleteScores(): boolean {
    // Only Admin (1) and Chair (2) can delete
    const roleIds = this.getUserRoleIds();
    return roleIds.includes(1) || roleIds.includes(2);
  }

  canViewScores(): boolean {
    // All logged-in users can view scores
    return this.isLoggedIn;
  }

  // Get primary role for display
  getPrimaryRole(): string {
    const roles = this.getUserRoles();
    if (roles.length === 0) return 'Guest';
    
    // Priority order
    if (roles.includes('Admin')) return 'Admin';
    if (roles.includes('Chair')) return 'Chair';
    if (roles.includes('Reviewer')) return 'Reviewer';
    if (roles.includes('Author')) return 'Author';
    
    return roles[0];
  }

  // Check if user has multiple roles
  hasMultipleRoles(): boolean {
    return this.getUserRoles().length > 1;
  }

  // Get user display name
  getUserDisplayName(): string {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('user_name') || 'User';
    }
    return 'User';
  }

  // Get user email
  getUserEmail(): string {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('email') || '';
    }
    return '';
  }
}