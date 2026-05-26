import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-simulador',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './simulador.component.html',
  styleUrl: './simulador.component.css',
})
export class SimuladorComponent implements OnInit {
  tab: string = 'prestamo';
  prestamoForm: FormGroup;
  cdtForm: FormGroup;
  ahorroForm: FormGroup;
  resultadoPrestamo: any;
  resultadoCdt: any;
  resultadoAhorro: any;
  loadingPrestamo = false;
  loadingCdt = false;
  loadingAhorro = false;
  error: string | null = null;

  constructor(private fb: FormBuilder, private apiService: ApiService, private route: ActivatedRoute, private router: Router) {
    this.prestamoForm = this.fb.group({
      monto: ['', [Validators.required]],
      tasa: ['1.85', [Validators.required]],
      cuotas: ['60', [Validators.required]],
    });

    this.cdtForm = this.fb.group({
      capital: ['', [Validators.required]],
      tasa: ['9.75', [Validators.required]],
      dias: ['360', [Validators.required]],
    });

    this.ahorroForm = this.fb.group({
      saldo: ['', [Validators.required]],
      deposito: ['', [Validators.required]],
      tasa: ['4.25', [Validators.required]],
      meses: ['12', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.route.url.subscribe(segments => {
      const path = segments[0]?.path;
      if (path === 'prestamo' || path === 'cdt' || path === 'ahorro') {
        this.tab = path;
      }
    });
  }

  setTab(tab: string): void {
    this.router.navigate(['/simulador', tab]);
  }

  simularPrestamo(): void {
    this.loadingPrestamo = true;
    this.error = null;
    const f = this.prestamoForm.value;
    const request = {
      monto: parseFloat(f.monto),
      plazoMeses: parseInt(f.cuotas),
      tasaMensual: parseFloat(f.tasa) / 100,
    };
    this.apiService.simularPrestamo(request).subscribe({
      next: (result) => { this.resultadoPrestamo = result; this.loadingPrestamo = false; },
      error: () => { this.error = 'Error en la simulación'; this.loadingPrestamo = false; },
    });
  }

  simularCdt(): void {
    this.loadingCdt = true;
    this.error = null;
    const f = this.cdtForm.value;
    const request = {
      capital: parseFloat(f.capital),
      plazoMeses: Math.round(parseInt(f.dias) / 30),
      tasaEfectivaAnual: parseFloat(f.tasa) / 100,
    };
    this.apiService.simularCdt(request).subscribe({
      next: (result) => { this.resultadoCdt = result; this.loadingCdt = false; },
      error: () => { this.error = 'Error en la simulación'; this.loadingCdt = false; },
    });
  }

  simularAhorro(): void {
    this.loadingAhorro = true;
    this.error = null;
    const f = this.ahorroForm.value;
    const request = {
      saldoInicial: parseFloat(f.saldo),
      depositoMensual: parseFloat(f.deposito),
      tasaMensual: parseFloat(f.tasa) / 100,
      meses: parseInt(f.meses),
    };
    this.apiService.simularAhorro(request).subscribe({
      next: (result) => { this.resultadoAhorro = result; this.loadingAhorro = false; },
      error: () => { this.error = 'Error en la simulación'; this.loadingAhorro = false; },
    });
  }
}
