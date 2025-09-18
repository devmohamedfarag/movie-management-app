// admin-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { AuthService } from '../../../../core/services/auth.service';
import { LoadingService } from '../../../../core/services/loading.service';
import { MovieService } from '../../../../core/services/movie.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MovieManagementComponent } from "../movie-management/movie-management.component";
import { OmdbSearchComponent } from "../omdb-search/omdb-search.component";
import { MatListModule } from "@angular/material/list";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  imports: [MatToolbarModule, MatIconModule, MatCardModule, MatTabsModule, MovieManagementComponent, OmdbSearchComponent, MatListModule, MatProgressSpinnerModule]
})
export class AdminDashboardComponent implements OnInit {
  selectedTabIndex = 0;
  adminName: string = '';
  totalMovies: number = 0;
  totalUsers: number = 0;
  recentActivity: any[] = [];

  constructor(
    private authService: AuthService,
    private movieService: MovieService,
    private notificationService: NotificationService,
    public loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.loadAdminInfo();
    this.loadDashboardStats();
  }

  private loadAdminInfo(): void {
    const user = this.authService.currentUserValue;
    this.adminName = user?.username || 'Admin';
  }

  private loadDashboardStats(): void {
    this.loadingService.setLoading(true);
    
    // Load total movies count
    this.movieService.getTotalMoviesCount().subscribe({
      next: (count) => {
        this.totalMovies = count;
      },
      error: (error) => {
        console.error('Error loading movies count:', error);
      }
    });

    // Load total users count (if you have a user service)
    // this.userService.getTotalUsersCount().subscribe(...);
    
    // Load recent activity
    this.loadRecentActivity();
    
    this.loadingService.setLoading(false);
  }

  private loadRecentActivity(): void {
    // You can implement this based on your needs
    this.recentActivity = [
      { action: 'Movie Added', item: 'The Batman', time: new Date() },
      { action: 'User Registered', item: 'john_doe', time: new Date() },
      { action: 'Movie Rated', item: 'Dune', time: new Date() }
    ];
  }

  onTabChanged(event: MatTabChangeEvent): void {
    this.selectedTabIndex = event.index;
  }

  logout(): void {
    this.authService.logout();
    this.notificationService.showSuccess('Logged out successfully');
  }
}