import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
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

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    this.loadSalesData();
  }

  loadSalesData() {
    // Ejemplo de llamada a la API
    this.http.get('http://localhost:8000/sales/summary').subscribe({
      next: (data: any) => {
        this.salesTotal = data.total_sales || 0;
      },
      error: (error) => {
        console.error('Error loading sales data:', error);
      }
    });

    this.http.get('http://localhost:8000/sales/by-category').subscribe({
      next: (data: any) => {
        this.salesByCategory = data || [];
      },
      error: (error) => {
        console.error('Error loading category data:', error);
      }
    });
  }
}
