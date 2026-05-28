import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ApiService } from '../../../core/services/api.service';
import { filter } from 'rxjs/operators';

interface OpcionMenu {
  id: number;
  nombre: string;
  ruta: string;
  icono: string;
  orden: number;
  hijos: OpcionMenu[];
}

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
})
export class NavigationComponent implements OnInit {
  userRole: string | null = null;
  loading = true;
  error: string | null = null;
  isAdmin = false;

  opcionesMenu: OpcionMenu[] = [];
  opcionesAdmin: OpcionMenu[] = [];
  openMenus: Set<number> = new Set();

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userRole = this.authService.getUserRole();
    this.isAdmin = this.userRole === 'ADMIN';
    this.cargarOpciones();

    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.autoAbrirMenus(e.url);
    });
  }

  private cargarOpciones(): void {
    this.apiService.getOpciones().subscribe({
      next: (data: OpcionMenu[]) => {
        this.opcionesMenu = data.filter(o => !o.ruta?.startsWith('/admin'));
        this.opcionesAdmin = data.filter(o => o.ruta?.startsWith('/admin'));
        this.loading = false;
        this.autoAbrirMenus(this.router.url);
      },
      error: () => {
        this.error = 'Error cargando menú';
        this.loading = false;
      }
    });
  }

  private autoAbrirMenus(url: string): void {
    [...this.opcionesMenu, ...this.opcionesAdmin].forEach(op => {
      if (op.hijos?.length > 0) {
        if (op.hijos.some(h => url.startsWith(h.ruta))) {
          this.openMenus.add(op.id);
        }
      }
    });
  }

  toggleMenu(id: number): void {
    if (this.openMenus.has(id)) {
      this.openMenus.delete(id);
    } else {
      this.openMenus.add(id);
    }
  }

  isOpen(id: number): boolean {
    return this.openMenus.has(id);
  }

  onLogout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
