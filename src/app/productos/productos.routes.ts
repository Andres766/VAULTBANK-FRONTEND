import { Routes } from '@angular/router';
import { ListaProductosComponent } from './pages/lista-productos/lista-productos.component';
import { CrearProductoComponent } from './pages/crear-producto/crear-producto.component';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto.component';

export const PRODUCTOS_ROUTES: Routes = [
  { path: '', component: ListaProductosComponent },
  { path: 'crear', component: CrearProductoComponent },
  { path: ':id', component: DetalleProductoComponent },
];
