import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-operacion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './operacion.component.html',
  styleUrl: './operacion.component.css',
})
export class OperacionComponent implements OnInit {
  operacionForm: FormGroup;
  tipo: string = '';
  loading = false;
  error: string | null = null;
  success: string | null = null;
  productos: any[] = [];
  cuentasDestino: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {
    this.operacionForm = this.fb.group({
      productoId: ['', [Validators.required]],
      productoDestino: [''],
      monto: ['', [Validators.required, Validators.min(0.01)]],
      descripcion: [''],
    });
  }

  ngOnInit(): void {
    // Reacciona a los cambios de :tipo en la URL (depositar/retirar/transferir)
    // sin depender de que Angular recree el componente.
    this.route.paramMap.subscribe((params) => {
      this.tipo = params.get('tipo') || '';
      this.error = null;
      this.success = null;
      this.operacionForm.reset({
        productoId: '',
        productoDestino: '',
        monto: '',
        descripcion: '',
      });

      const destino = this.operacionForm.get('productoDestino');
      if (this.tipo === 'transferir') {
        destino?.setValidators([Validators.required]);
      } else {
        destino?.clearValidators();
      }
      destino?.updateValueAndValidity();
    });

    // Cuentas origen: el admin ve todas; el cliente solo las suyas.
    const obs = this.authService.isAdmin()
      ? this.apiService.getProductos()
      : this.apiService.getProductosPorCliente(this.authService.getUserId()!);

    obs.subscribe({
      next: (data) => this.productos = data,
      error: () => {}
    });

    // Cuentas destino para transferencias: cualquier cuenta activa del banco.
    this.apiService.getCuentasDestino().subscribe({
      next: (data) => this.cuentasDestino = data,
      error: () => {}
    });
  }

  getTipoLabel(tipo: string): string {
    const labels: Record<string, string> = {
      depositar: 'Depositar',
      retirar: 'Retirar',
      transferir: 'Transferir',
    };
    return labels[tipo] || tipo;
  }

  getTipoDescription(tipo: string): string {
    const descriptions: Record<string, string> = {
      depositar: 'Agrega dinero a tu cuenta.',
      retirar: 'Saca dinero de tu cuenta.',
      transferir: 'Envía dinero a otra cuenta bancaria.',
    };
    return descriptions[tipo] || '';
  }

  onOperacion(): void {
    if (this.operacionForm.invalid) return;

    this.loading = true;
    this.error = null;
    this.success = null;

    const f = this.operacionForm.value;

    let observable;
    switch (this.tipo) {
      case 'depositar':
        observable = this.apiService.depositar({
          productoId: Number(f.productoId),
          monto: Number(f.monto),
          descripcion: f.descripcion,
        });
        break;
      case 'retirar':
        observable = this.apiService.retirar({
          productoId: Number(f.productoId),
          monto: Number(f.monto),
          descripcion: f.descripcion,
        });
        break;
      case 'transferir':
        observable = this.apiService.transferir({
          productoOrigenId: Number(f.productoId),
          productoDestinoId: Number(f.productoDestino),
          monto: Number(f.monto),
          descripcion: f.descripcion,
        });
        break;
      default:
        return;
    }

    observable.subscribe({
      next: () => {
        this.success = 'Operación completada exitosamente';
        setTimeout(() => this.router.navigate(['/transacciones']), 2000);
      },
      error: (err) => {
        this.error = err.error?.mensaje || 'Error en la operación';
        this.loading = false;
      },
    });
  }
}
