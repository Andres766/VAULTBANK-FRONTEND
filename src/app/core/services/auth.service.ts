import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nombre: string;
  apellido: string;
  username: string;
  email: string;
  password: string;
  cedula: string;
  telefono: string;
  rol?: string;
}

export interface AuthResponse {
  userId: number;
  accessToken: string;
  refreshToken: string;
  rol: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/login`, request)
      .pipe(
        tap((response) => {
          this.saveTokens(response.accessToken, response.refreshToken, response.rol, response.userId);
          this.currentUserSubject.next({ rol: response.rol, userId: response.userId });
        })
      );
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/register`, request)
      .pipe(
        tap((response) => {
          this.saveTokens(response.accessToken, response.refreshToken, response.rol, response.userId);
          this.currentUserSubject.next({ rol: response.rol, userId: response.userId });
        })
      );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  getUserId(): number | null {
    const id = localStorage.getItem('userId');
    if (!id) return null;
    const num = Number(id);
    return isNaN(num) || num === 0 ? null : num;
  }

  isAdmin(): boolean {
    return this.getUserRole() === 'ADMIN';
  }

  isCliente(): boolean {
    return this.getUserRole() === 'CLIENTE';
  }

  private saveTokens(accessToken: string, refreshToken: string, rol: string, userId: number): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('userRole', rol);
    localStorage.setItem('userId', String(userId));
  }

  private loadUserFromStorage(): void {
    const rol = localStorage.getItem('userRole');
    const rawId = localStorage.getItem('userId');
    const parsedId = rawId ? Number(rawId) : null;
    const userId = parsedId && !isNaN(parsedId) ? parsedId : null;

    // Limpiar userId corrupto ("undefined", "NaN", etc.)
    if (rawId && !userId) {
      localStorage.removeItem('userId');
    }

    if (rol) {
      this.currentUserSubject.next({ rol, userId });
    }
  }
}
