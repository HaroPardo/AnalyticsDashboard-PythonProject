import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject: BehaviorSubject<any>;
    public currentUser: Observable<any>;
    private jwtHelper = new JwtHelperService();

    constructor(private http: HttpClient) {
        const userJson = localStorage.getItem('currentUser');
        this.currentUserSubject = new BehaviorSubject<any>(userJson ? JSON.parse(userJson) : null);
        this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue() {
        return this.currentUserSubject.value;
    }

    login(username: string, password: string) {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);  // Corregido: aooend -> append

        return this.http.post<any>('http://localhost:8000/token', formData)
        .pipe(map(response => {
            if (response && response.access_token) {
                const user = {
                    username: username,
                    token: response.access_token,
                    role: this.jwtHelper.decodeToken(response.access_token).role
                };
                localStorage.setItem('currentUser', JSON.stringify(user));
                this.currentUserSubject.next(user);
            }
            return response;
        }));
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
    }

    isAuthenticated(): boolean {
        const token = this.currentUserValue?.token;
        return token && !this.jwtHelper.isTokenExpired(token);
    }

    hasRole(role: string): boolean {
        const user = this.currentUserValue;
        return user && user.role === role;
    }
}
