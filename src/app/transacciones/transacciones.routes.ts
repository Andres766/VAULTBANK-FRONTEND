import { Routes } from '@angular/router';
import { ListaTransaccionesComponent } from './pages/lista-transacciones/lista-transacciones.component';
import { OperacionComponent } from './pages/operacion/operacion.component';

export const TRANSACCIONES_ROUTES: Routes = [
  { path: '', component: ListaTransaccionesComponent },
  { path: 'operacion/:tipo', component: OperacionComponent },
];
