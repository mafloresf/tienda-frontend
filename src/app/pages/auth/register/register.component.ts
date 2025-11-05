import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  username = '';
  password = '';
  nombre = '';
  apellidos = '';
  direccion = '';
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.auth.register(this.username, this.password).subscribe({
      next: () => { this.success = 'Registrado correctamente'; setTimeout(() => this.router.navigate(['/auth/login']), 1000); },
      error: (err) => this.error = err?.error?.message || 'Error al registrar'
    });
  }
}
