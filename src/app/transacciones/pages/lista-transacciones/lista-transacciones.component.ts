import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-transacciones',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-transacciones.component.html',
  styleUrl: './lista-transacciones.component.css',
})
export class ListaTransaccionesComponent {}
