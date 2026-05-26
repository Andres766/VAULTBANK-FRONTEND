import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-productos.component.html',
  styleUrl: './lista-productos.component.css',
})
export class ListaProductosComponent implements OnInit {
  productos: any[] = [];
  loading = false;
  error: string | null = null;
  isAdmin = false;

  constructor(private apiService: ApiService, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadProductos();
  }

  loadProductos(): void {
    this.loading = true;
    this.error = null;

    const obs = this.isAdmin
      ? this.apiService.getProductos()
      : this.apiService.getProductosPorCliente(this.authService.getUserId()!);

    obs.subscribe({
      next: (data) => {
        this.productos = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error cargando productos';
        this.loading = false;
        console.error(err);
      },
    });
  }

  getGradiente(tipo: string): string {
    const grad: Record<string, string> = {
      CUENTA_AHORRO: 'from-emerald-500 to-teal-600',
      CUENTA_CORRIENTE: 'from-blue-500 to-indigo-600',
      CDT: 'from-violet-500 to-purple-700',
      PRESTAMO_PERSONAL: 'from-amber-500 to-orange-600',
    };
    return grad[tipo] || 'from-slate-600 to-slate-800';
  }

  getTipoProductoLabel(tipo: string): string {
    const labels: Record<string, string> = {
      CUENTA_AHORRO: 'Ahorro',
      CUENTA_CORRIENTE: 'Corriente',
      CDT: 'Inversión',
      PRESTAMO_PERSONAL: 'Personal',
    };
    return labels[tipo] || tipo;
  }

  getTipoProductoTitle(tipo: string): string {
    const titles: Record<string, string> = {
      CUENTA_AHORRO: 'Cuenta de Ahorro',
      CUENTA_CORRIENTE: 'Cuenta Corriente',
      CDT: 'CDT',
      PRESTAMO_PERSONAL: 'Préstamo Personal',
    };
    return titles[tipo] || tipo;
  }

  getEstadoLabel(estado: string): string {
    const labels: Record<string, string> = {
      SOLICITADO: 'Solicitado',
      EN_ESTUDIO: 'En Estudio',
      APROBADO: 'Aprobado',
      ACTIVO: 'Activo',
      EN_MORA: 'En Mora',
      CANCELADO: 'Cancelado',
      CERRADO: 'Cerrado',
    };
    return labels[estado] || estado;
  }

  aprobar(id: number): void {
    this.apiService.cambiarEstadoProducto(id, 'ACTIVO').subscribe({
      next: () => this.loadProductos(),
      error: () => { this.error = 'No se pudo aprobar el producto'; },
    });
  }

  rechazar(id: number): void {
    this.apiService.cambiarEstadoProducto(id, 'CANCELADO').subscribe({
      next: () => this.loadProductos(),
      error: () => { this.error = 'No se pudo rechazar el producto'; },
    });
  }

  getEstadoBadgeClass(estado: string): string {
    const classes: Record<string, string> = {
      ACTIVO: 'bg-green-50 text-green-600 border-green-200',
      APROBADO: 'bg-blue-50 text-blue-600 border-blue-200',
      SOLICITADO: 'bg-yellow-50 text-yellow-600 border-yellow-200',
      EN_ESTUDIO: 'bg-yellow-50 text-yellow-600 border-yellow-200',
      EN_MORA: 'bg-red-50 text-red-600 border-red-200',
      CANCELADO: 'bg-gray-50 text-gray-600 border-gray-200',
      CERRADO: 'bg-gray-50 text-gray-600 border-gray-200',
    };
    return classes[estado] || 'bg-gray-50 text-gray-600 border-gray-200 border';
  }
}
