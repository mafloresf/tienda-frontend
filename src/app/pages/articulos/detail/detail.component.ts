import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArticuloService } from '../../../core/services/articulo.service';
import { Articulo } from '../../../models/articulo';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-articulo-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.component.html'
})
export class ArticuloDetailComponent implements OnInit {
  articulo?: Articulo;
  id?: number;
  constructor(private route: ActivatedRoute, private svc: ArticuloService) {}
  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) this.svc.getById(this.id).subscribe(a => this.articulo = a);
  }
}
