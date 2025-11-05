import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArticuloService } from '../../../core/services/articulo.service';
import { Articulo } from '../../../models/articulo';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../../core/services/carrito.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-articulo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html'
})
export class ArticuloListComponent implements OnInit {
  articulos: Articulo[] = [];
  idTienda = 0;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private articuloService: ArticuloService,
    private carrito: CarritoService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.idTienda = Number(this.route.snapshot.paramMap.get('id'));
    this.load();
  }

  load() {
    this.loading = true;
    this.articuloService.getByTienda(this.idTienda).subscribe({
      next: a => { this.articulos = a; this.loading = false; },
      error: () => { this.error = 'Error cargando artículos'; this.loading = false; }
    });
  }

  addToCart(art: Articulo) {
    debugger
    const idCliente = this.auth.getClienteId();
    if (!idCliente) return alert('Inicia sesión primero');
    this.carrito.addToCart(idCliente, art.idArticulo!).subscribe({
      next: () => alert('Agregado al carrito'),
      error: () => alert('Error al agregar')
    });
  }
}
