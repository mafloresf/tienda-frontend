import { Routes } from '@angular/router';
import { TiendaListComponent } from './pages/tiendas/list/list.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { ArticuloListComponent } from './pages/articulos/list/list.component';
import { CartComponent } from './pages/carrito/cart/cart.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: TiendaListComponent },
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },
  { path: 'tiendas', component: TiendaListComponent },
  { path: 'tiendas/:id/articulos', component: ArticuloListComponent },
  { path: 'carrito', component: CartComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
