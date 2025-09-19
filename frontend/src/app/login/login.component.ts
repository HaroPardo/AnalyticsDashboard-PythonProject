import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service'; // Ruta corregida

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false  // ← Asegúrate de que NO sea standalone
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService) {}

  onSubmit(): void {
    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.errorMessage = '';
      },
      error: (error: any) => { // Tipo explícito añadido
        this.errorMessage = 'Error en el login. Verifica tus credenciales.';
        console.error('Login error:', error);
      }
    });
  }
}
