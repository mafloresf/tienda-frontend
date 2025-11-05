import { Component, OnInit } from '@angular/core';
import { CarritoService } from '../../../core/services/carrito.service';
import { Compra } from '../../../models/compra';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  compras: Compra[] = [];
  idCliente?: number;
  loading = false;
  error = '';

  constructor(private carrito: CarritoService, private auth: AuthService) {}

  ngOnInit() {
    this.idCliente = this.auth.getClienteId() ?? undefined;
    if (this.idCliente) this.load();
  }

  load() {
    if (!this.idCliente) return;
    this.loading = true;
    this.carrito.getCartByCliente(this.idCliente).subscribe({
      next: c => { this.compras = c; this.loading = false; },
      error: () => { this.error = 'Error cargando carrito'; this.loading = false; }
    });
  }

  remove(idCompra: number) {
    this.carrito.removeFromCart(idCompra).subscribe({ next: () => this.load(), error: () => alert('Error') });
  }
}
