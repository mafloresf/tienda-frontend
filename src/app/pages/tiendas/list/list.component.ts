import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TiendaService } from '../../../core/services/tienda.service';
import { Tienda } from '../../../models/tienda';

@Component({
  selector: 'app-tienda-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list.component.html'
})
export class TiendaListComponent implements OnInit {
  tiendas: Tienda[] = [];
  loading = false;
  error = '';

  constructor(private tiendaService: TiendaService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.tiendaService.getAll().subscribe({
      next: t => { this.tiendas = t; this.loading = false; },
      error: () => { this.error = 'Error cargando tiendas'; this.loading = false; }
    });
  }
}
