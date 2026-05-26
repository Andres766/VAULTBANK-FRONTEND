import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { NavigationComponent } from './shared/components/navigation/navigation.component';
import { AuthService } from './core/services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavigationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'VaultBank';
  isLoggedIn = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.checkLogin();

    this.authService.currentUser$.subscribe(() => {
      this.checkLogin();
    });

    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkLogin();
    });
  }

  private checkLogin(): void {
    const url = this.router.url;
    const isAuthRoute = url === '/login' || url === '/register' || url === '/';
    this.isLoggedIn = this.authService.isLoggedIn() && !isAuthRoute;
  }
}
