import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    // Enviar como JSON en lugar de FormData
    this.http.post('http://localhost:8000/register', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (response: any) => {
        if (response.message) {
          this.router.navigate(['/login']);
        }
      },
      error: (error) => {
        this.errorMessage = error.error?.detail || 'Registration failed';
        console.error('Registration error:', error);
      }
    });
  }
}
