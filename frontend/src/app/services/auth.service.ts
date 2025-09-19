import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  private jwtHelper = new JwtHelperService();

  constructor(private http: HttpClient, private router: Router) {
    // Obtener usuario del localStorage al inicializar
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(storedUser ? JSON.parse(storedUser) : null);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  login(username: string, password: string): Observable<any> {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    return this.http.post<any>('http://localhost:8000/token', formData)
      .pipe(map(response => {
        if (response && response.access_token) {
          // Decodificar el token para obtener información del usuario
          const decodedToken = this.jwtHelper.decodeToken(response.access_token);
          
          const user = {
            username: username,
            token: response.access_token,
            role: decodedToken.role
          };
          
          // Almacenar usuario en localStorage
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
          
          // Redirigir al dashboard después del login exitoso
          this.router.navigate(['/dashboard']);
        }
        return response;
      }));
  }

  logout(): void {
    // Eliminar usuario del localStorage
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    
    // Redirigir al login
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    const token = this.currentUserValue?.token;
    // Verificar si el token existe y no ha expirado
    return token && !this.jwtHelper.isTokenExpired(token);
  }

  getToken(): string | null {
    const user = this.currentUserValue;
    return user ? user.token : null;
  }

  hasRole(role: string): boolean {
    const user = this.currentUserValue;
    return user && user.role === role;
  }
}