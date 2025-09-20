import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    
    // Usa el método correcto que existe en tu AuthService
    if (this.authService.isLoggedIn()) {
      return true;
    }
    
    // Redirigir al login si no está autenticado
    this.router.navigate(['/login']);
    return false;
  }
}