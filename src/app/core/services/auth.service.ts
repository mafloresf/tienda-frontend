import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'tienda_token';
  private authState = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.authState.asObservable();

  constructor(private http: HttpClient) {}

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(tap(r => {
        localStorage.setItem(this.tokenKey, r.token);
        const decoded: any = this.getDecodedToken();
        if (decoded?.IdCliente) localStorage.setItem('cliente_id', decoded.IdCliente);
        this.authState.next(true);
      }));
  }

  register(username: string, password: string, idCliente?: number) {
    return this.http.post(`${environment.apiUrl}/auth/register`, { username, password, idCliente });
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('cliente_id');
    this.authState.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getDecodedToken(): any | null {
    const token = this.getToken();
    if (!token) return null;
    try { return jwtDecode(token); } catch { return null; }
  }

  getClienteId(): number | null {
    const v = localStorage.getItem('cliente_id');
    return v ? Number(v) : null;
  }
}
