import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7203/api/employee'; // backend login API

  constructor(private http: HttpClient) {}

  // ✅ Login
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap(response => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', response.token);
        }
      })
    );
  }

  // ✅ Token getter
  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  // ✅ Login check
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // ✅ Logout
  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  }
}
