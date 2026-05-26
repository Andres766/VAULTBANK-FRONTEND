import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
})
export class NavigationComponent implements OnInit {
  userRole: string | null = null;
  loading = false;
  error: string | null = null;
  isAdmin = false;

  transaccionesOpen = false;
  simuladorOpen = false;
  adminOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.userRole = this.authService.getUserRole();
    this.isAdmin = this.userRole === 'ADMIN';

    // Auto-abrir submenú según ruta activa
    this.checkActiveRoute(this.router.url);
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.checkActiveRoute(e.url);
    });
  }

  private checkActiveRoute(url: string): void {
    if (url.startsWith('/transacciones')) this.transaccionesOpen = true;
    if (url.startsWith('/simulador')) this.simuladorOpen = true;
    if (url.startsWith('/admin')) this.adminOpen = true;
  }

  toggleTransacciones(): void {
    this.transaccionesOpen = !this.transaccionesOpen;
  }

  toggleSimulador(): void {
    this.simuladorOpen = !this.simuladorOpen;
  }

  toggleAdmin(): void {
    this.adminOpen = !this.adminOpen;
  }

  onLogout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
