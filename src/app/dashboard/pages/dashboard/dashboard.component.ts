import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  dashboard: any;
  loading = false;
  error: string | null = null;
  isAdmin = false;

  constructor(private apiService: ApiService, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = null;

    const obs = this.isAdmin
      ? this.apiService.getDashboard()
      : this.apiService.getDashboardCliente(this.authService.getUserId()!);

    obs.subscribe({
      next: (data) => {
        this.dashboard = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          this.error = 'No autenticado. Por favor inicia sesión nuevamente.';
        } else if (err.status === 403) {
          this.error = 'No tienes permisos para acceder al dashboard.';
        } else if (err.status === 0) {
          this.error = 'No se puede conectar al servidor.';
        } else {
          this.error = err.error?.mensaje || `Error del servidor: ${err.status}`;
        }
      },
    });
  }
}
