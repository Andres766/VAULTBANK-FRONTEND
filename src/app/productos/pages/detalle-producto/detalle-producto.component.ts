import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css',
})
export class DetalleProductoComponent implements OnInit {
  producto: any = null;
  transacciones: any[] = [];
  loading = false;
  loadingTx = false;
  error: string | null = null;
  isAdmin = false;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProducto(id);
  }

  loadProducto(id: number): void {
    this.loading = true;
    this.error = null;
    this.apiService.getProductoPorId(id).subscribe({
      next: (data) => {
        this.producto = data;
        this.loading = false;
        this.loadTransacciones(id);
      },
      error: () => {
        this.error = 'No se pudo cargar el producto';
        this.loading = false;
      },
    });
  }

  loadTransacciones(id: number): void {
    this.loadingTx = true;
    this.apiService.getTransacciones(id).subscribe({
      next: (data) => {
        this.transacciones = data;
        this.loadingTx = false;
      },
      error: () => {
        this.loadingTx = false;
      },
    });
  }

  get esCuenta(): boolean {
    return this.producto?.tipoProducto === 'CUENTA_AHORRO' || this.producto?.tipoProducto === 'CUENTA_CORRIENTE';
  }

  getTipoProductoLabel(tipo: string): string {
    const labels: Record<string, string> = {
      CUENTA_AHORRO: 'Cuenta de Ahorro',
      CUENTA_CORRIENTE: 'Cuenta Corriente',
      CDT: 'Certificado de Depósito (CDT)',
      PRESTAMO_PERSONAL: 'Préstamo Personal',
    };
    return labels[tipo] || tipo;
  }

  /** Gradiente del header según el tipo de producto. */
  getGradiente(tipo: string): string {
    const grad: Record<string, string> = {
      CUENTA_AHORRO: 'from-emerald-500 to-teal-600',
      CUENTA_CORRIENTE: 'from-blue-500 to-indigo-600',
      CDT: 'from-violet-500 to-purple-700',
      PRESTAMO_PERSONAL: 'from-amber-500 to-orange-600',
    };
    return grad[tipo] || 'from-slate-600 to-slate-800';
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
      ACTIVO: 'bg-green-100 text-green-700',
      APROBADO: 'bg-blue-100 text-blue-700',
      SOLICITADO: 'bg-yellow-100 text-yellow-700',
      EN_ESTUDIO: 'bg-yellow-100 text-yellow-700',
      EN_MORA: 'bg-red-100 text-red-700',
      CANCELADO: 'bg-gray-200 text-gray-600',
      CERRADO: 'bg-gray-200 text-gray-600',
    };
    return classes[estado] || 'bg-gray-100 text-gray-600';
  }

  getTxIcon(tipo: string): string {
    return tipo;
  }

  getTxColor(tipo: string): string {
    const colors: Record<string, string> = {
      DEPOSITO: 'bg-emerald-100 text-emerald-600',
      RETIRO: 'bg-rose-100 text-rose-600',
      TRANSFERENCIA: 'bg-indigo-100 text-indigo-600',
    };
    return colors[tipo] || 'bg-gray-100 text-gray-600';
  }
}
