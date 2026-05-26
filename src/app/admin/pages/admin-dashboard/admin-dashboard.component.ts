import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  dashboard: any;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
      },
      error: (err) => console.error(err),
    });
  }
}
