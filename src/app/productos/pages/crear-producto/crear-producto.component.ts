import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-crear-producto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './crear-producto.component.html',
  styleUrl: './crear-producto.component.css',
})
export class CrearProductoComponent implements OnInit {
  productForm: FormGroup;
  loading = false;
  error: string | null = null;
  clientes: any[] = [];
  isAdmin = false;

  showCupoSobregiro = false;
  showCapitalInicial = false;
  showPlazo = false;
  showTasaYCuotas = false;
  showTasaCdt = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      tipo: ['', [Validators.required]],
      clienteId: ['', [Validators.required]],
      nombre: ['', [Validators.required]],
      saldoInicial: [0, [Validators.required, Validators.min(0)]],
      cupoSobregiro: [1000000],
      capitalInicial: [''],
      plazoMeses: [''],
      tasaMensual: [''],
      numeroCuotas: [''],
      tasaEfectivaAnual: [''],
    });
  }

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();

    if (this.isAdmin) {
      // El admin elige para qué cliente crea el producto.
      this.apiService.getUsuarios().subscribe({
        next: (usuarios) => {
          this.clientes = usuarios.filter(u => u.rol === 'CLIENTE');
        },
        error: () => {}
      });
    } else {
      // El cliente solicita para sí mismo: fijamos su propio id.
      this.productForm.get('clienteId')?.setValue(this.authService.getUserId());
    }
  }

  onTipoChange(): void {
    const tipo = this.productForm.get('tipo')?.value;
    this.showCupoSobregiro = tipo === 'cuenta-corriente';
    this.showCapitalInicial = tipo === 'cdt';
    this.showPlazo = tipo === 'cdt';
    this.showTasaYCuotas = tipo === 'prestamo-personal';
    this.showTasaCdt = tipo === 'cdt';
  }

  onCreate(): void {
    if (this.productForm.invalid) return;

    this.loading = true;
    this.error = null;

    const tipo = this.productForm.get('tipo')?.value;
    const request = this.buildRequest(tipo);

    this.apiService.crearProducto(tipo, request).subscribe({
      next: () => {
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error creando producto';
        this.loading = false;
      },
    });
  }

  private buildRequest(tipo: string): any {
    const f = this.productForm.value;
    const base = {
      clienteId: Number(f.clienteId),
      nombre: f.nombre,
    };

    switch (tipo) {
      case 'cuenta-ahorro':
        return { ...base, saldoInicial: parseFloat(f.saldoInicial) || 0 };
      case 'cuenta-corriente':
        return {
          ...base,
          saldoInicial: parseFloat(f.saldoInicial) || 0,
          cupoSobregiro: parseFloat(f.cupoSobregiro) || 0,
        };
      case 'cdt':
        return {
          ...base,
          capitalInicial: parseFloat(f.capitalInicial),
          plazoMeses: parseInt(f.plazoMeses),
          tasaEfectivaAnual: parseFloat(f.tasaEfectivaAnual),
        };
      case 'prestamo-personal':
        return {
          ...base,
          montoAprobado: parseFloat(f.saldoInicial),
          tasaMensual: parseFloat(f.tasaMensual),
          numeroCuotas: parseInt(f.numeroCuotas),
        };
      default:
        return base;
    }
  }
}
