import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Compra } from '../../models/compra';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private url = `${environment.apiUrl}/clientearticulo`;
  constructor(private http: HttpClient) { }
  addToCart(idCliente: number, idArticulo: number) {
    debugger
    return this.http.post(this.url, { idCliente, idArticulo });
  }

  getCartByCliente(idCliente: number): Observable<Compra[]> {
    // this.url apunta a la ruta base del controller: /api/ClienteArticulo
    return this.http.get<Compra[]>(`${this.url}/${idCliente}`);
  }

  removeFromCart(idCompra: number) {
    return this.http.delete(`${this.url}/${idCompra}`);
  }
  checkout(idCliente: number) { return this.http.post(`${this.url}/checkout/${idCliente}`, {}); }
}
