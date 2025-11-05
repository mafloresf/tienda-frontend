import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Tienda } from '../../models/tienda';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TiendaService {
  private url = `${environment.apiUrl}/tiendas`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Tienda[]> { return this.http.get<Tienda[]>(this.url); }
  getById(id: number) { return this.http.get<Tienda>(`${this.url}/${id}`); }
  create(t: Tienda) { return this.http.post(this.url, t); }
  update(id: number, t: Tienda) { return this.http.put(`${this.url}/${id}`, t); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
