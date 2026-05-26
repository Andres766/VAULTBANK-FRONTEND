import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-tasas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasas.component.html',
  styleUrl: './tasas.component.css',
})
export class TasasComponent implements OnInit {
  tasas: any[] = [];
  loading = false;
  error: string | null = null;
  tasaForms: Map<number, FormGroup> = new Map();

  constructor(private apiService: ApiService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadTasas();
  }

  getTipoTasaLabel(tipo: string): string {
    const labels: Record<string, string> = {
      AHORRO: 'Cuenta Ahorro',
      CDT: 'Inversión',
      PRESTAMO_PERSONAL: 'Personal',
      PRESTAMO_HIPOTECARIO: 'Hipotecario',
      SOBREGIRO: 'Sobregiro',
    };
    return labels[tipo] || tipo;
  }

  loadTasas(): void {
    this.loading = true;
    this.apiService.getTasas().subscribe({
      next: (data) => {
        this.tasas = data;
        this.tasas.forEach((tasa) => {
          this.tasaForms.set(tasa.id, this.fb.group({
            valor: [tasa.valor * 100, [Validators.required]],
          }));
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error cargando tasas';
        this.loading = false;
      },
    });
  }

  getTasaForm(id: number): FormGroup {
    return this.tasaForms.get(id) || this.fb.group({ valor: [''] });
  }

  getTasaValueControl(id: number) {
    return this.getTasaForm(id).get('valor') as any;
  }

  actualizarTasa(id: number): void {
    const form = this.getTasaForm(id);
    if (form.invalid) return;

    const valor = form.get('valor')?.value / 100;
    // Aquí iría la llamada al API para actualizar la tasa
    // this.apiService.actualizarTasa(id, { valor }).subscribe(...)
  }
}
