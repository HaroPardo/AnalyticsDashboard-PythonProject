import {Injectable } from '@angular/core';
import {HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {
    private apiUrl = 'http://localhost:8000';

    constructor(private http: HttpClient) { }
    
    getSalesSummary(startDate?: Date, endDate?: Date, category?: string): Observable<any> {
        let params = new HttpParams();

        if (startDate) {
            params = params.set('start_date', startDate.toISOString());
        }

        if (endDate) {
            params = params.set('end_date', endDate.toISOString());
        }

        if (category) {
            params = params.set('category', category);
        }

        return this.http.get(`${this.apiUrl}/sales/summary`, {params});
    }

    getSalesByCategory(startDate?: Date, endDate?: Date): Observable<any> {
        let params = new HttpParams();

        if (startDate) {
            params = params.set('start_date', startDate.toISOString());
        }

        if (endDate) {
            params = params.set('end_date', endDate.toISOString());
        }

        return this.http.get(`${this.apiUrl}/sales/by-category`, { params });
    }

    //More methods for different endpoints
}