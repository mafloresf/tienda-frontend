import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Articulo } from '../../models/articulo';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ArticuloService {
  private url = `${environment.apiUrl}/articulos`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Articulo[]> { return this.http.get<Articulo[]>(this.url); }
  getById(id: number) { return this.http.get<Articulo>(`${this.url}/${id}`); }
  getByTienda(idTienda: number) { return this.http.get<Articulo[]>(`${this.url}/tienda/${idTienda}`); }
  create(a: Articulo) { return this.http.post(this.url, a); }
  update(id: number, a: Articulo) { return this.http.put(`${this.url}/${id}`, a); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
