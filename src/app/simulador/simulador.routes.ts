import { Routes } from '@angular/router';
import { SimuladorComponent } from './pages/simulador/simulador.component';

export const SIMULADOR_ROUTES: Routes = [
  { path: '', redirectTo: 'prestamo', pathMatch: 'full' },
  { path: 'prestamo', component: SimuladorComponent },
  { path: 'cdt', component: SimuladorComponent },
  { path: 'ahorro', component: SimuladorComponent },
];
