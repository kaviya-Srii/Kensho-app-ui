import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// --- Type-Safe Interfaces ---

// Describes the data we expect when a user logs in
export interface AuthResponse {
  token: string;
}

// Describes the credentials we send to the server
export interface UserCredentials {
  email: string;
  password?: string; // Password is optional for some operations
  name?: string; // Name is optional, used for registration
}

// Describes a generic success or error message from the API
export interface MessageResponse {
  message: string;
}


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api/auth';

  register(userData: UserCredentials): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.baseUrl}/register`, userData);
  }

  login(userData: UserCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, userData);
  }
}

