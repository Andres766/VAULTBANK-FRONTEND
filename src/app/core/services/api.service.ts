import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Productos
  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos`);
  }

  getProductoPorId(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/productos/${id}`);
  }

  getProductosPorCliente(clienteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos/cliente/${clienteId}`);
  }

  getCuentasDestino(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/productos/cuentas-destino`);
  }

  crearProducto(tipo: string, request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/productos/${tipo}`, request);
  }

  cambiarEstadoProducto(id: number, estado: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/productos/${id}/estado?estado=${estado}`, {});
  }

  // Transacciones
  getTransacciones(productoId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/transacciones/producto/${productoId}`);
  }

  depositar(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/transacciones/depositar`, request);
  }

  retirar(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/transacciones/retirar`, request);
  }

  transferir(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/transacciones/transferir`, request);
  }

  // Simulador
  simularPrestamo(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/simulador/prestamo`, request);
  }

  simularCdt(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/simulador/cdt`, request);
  }

  simularAhorro(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/simulador/ahorro`, request);
  }

  // Dashboard
  getDashboard(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dashboard`);
  }

  getDashboardCliente(clienteId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dashboard/cliente/${clienteId}`);
  }

  // Usuarios
  getUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuarios`);
  }

  // Tasas
  getTasas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tasas`);
  }

  // Opciones de menú
  getOpciones(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/opciones`);
  }
}
