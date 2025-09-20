import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  salesTotal: number = 0;
  salesByCategory: any[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    this.loadSalesData();
  }

  loadSalesData() {
    this.loading = true;
    this.error = '';
    
    this.http.get('http://localhost:8000/sales/summary').subscribe({
      next: (data: any) => {
        this.salesTotal = data.total_sales || 0;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading sales data:', error);
        this.error = 'Error al cargar datos de ventas';
        this.loading = false;
      }
    });

    this.http.get('http://localhost:8000/sales/by-category').subscribe({
      next: (data: any) => {
        this.salesByCategory = data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading category data:', error);
        this.error = 'Error al cargar datos por categoría';
        this.loading = false;
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
