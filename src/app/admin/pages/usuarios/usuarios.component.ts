import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css',
})
export class UsuariosComponent implements OnInit {
  clientes: any[] = [];
  loading = false;
  error: string | null = null;

  clienteSeleccionado: any = null;
  productosCliente: any[] = [];
  loadingProductos = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadClientes();
  }

  loadClientes(): void {
    this.loading = true;
    this.error = null;
    this.apiService.getUsuarios().subscribe({
      next: (usuarios) => {
        this.clientes = usuarios.filter((u) => u.rol === 'CLIENTE');
        this.loading = false;
      },
      error: () => {
        this.error = 'Error cargando los clientes';
        this.loading = false;
      },
    });
  }

  verProductos(cliente: any): void {
    this.clienteSeleccionado = cliente;
    this.productosCliente = [];
    this.loadingProductos = true;
    this.apiService.getProductosPorCliente(cliente.id).subscribe({
      next: (data) => {
        this.productosCliente = data;
        this.loadingProductos = false;
      },
      error: () => {
        this.loadingProductos = false;
      },
    });
  }

  cerrarDetalle(): void {
    this.clienteSeleccionado = null;
    this.productosCliente = [];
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
    return (classes[estado] || 'bg-gray-50 text-gray-600 border-gray-200') + ' border';
  }
}
