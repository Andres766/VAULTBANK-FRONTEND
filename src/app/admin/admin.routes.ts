import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';
import { TasasComponent } from './pages/tasas/tasas.component';

export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminDashboardComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'tasas', component: TasasComponent },
];
