import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Cliente } from '../../models/cliente';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private url = `${environment.apiUrl}/clientes`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Cliente[]> { return this.http.get<Cliente[]>(this.url); }
  getById(id: number) { return this.http.get<Cliente>(`${this.url}/${id}`); }
  create(c: Cliente) { return this.http.post(this.url, c); }
  update(id: number, c: Cliente) { return this.http.put(`${this.url}/${id}`, c); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
