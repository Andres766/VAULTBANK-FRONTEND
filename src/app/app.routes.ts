import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { DashboardComponent } from './dashboard/pages/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: 'productos',
    loadChildren: () => import('./productos/productos.routes').then((m) => m.PRODUCTOS_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'transacciones',
    loadChildren: () => import('./transacciones/transacciones.routes').then((m) => m.TRANSACCIONES_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'simulador',
    loadChildren: () => import('./simulador/simulador.routes').then((m) => m.SIMULADOR_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    canActivate: [authGuard, roleGuard],
    data: { requiredRole: 'ADMIN' },
  },
  { path: '**', redirectTo: 'dashboard' },
];
