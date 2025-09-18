import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { SelectionModel } from '@angular/cdk/collections';
import { LoadingService } from '../../../../core/services/loading.service';
import { MovieService } from '../../../../core/services/movie.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { MovieDto, PageResponse } from '../../../../shared/models/movie.models';
import { MovieDetailsDialogComponent } from '../../../movie-details-dialog/movie-details-dialog.component';
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatChipsModule } from "@angular/material/chips";
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { EditMovieDialogComponent } from '../../../../shared/components/edit-movie-dialog/edit-movie-dialog.component';



@Component({
  selector: 'app-movie-management',
  templateUrl: './movie-management.component.html',
  styleUrls: ['./movie-management.component.css'],
  imports: [MatIconModule,MatFormFieldModule,FormsModule, MatInputModule, MatCardModule, MatFormFieldModule, MatSelectModule, MatProgressSpinnerModule, MatTableModule, MatCheckboxModule, MatChipsModule, MatPaginatorModule]
})
export class MovieManagementComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['select', 'poster', 'title', 'year', 'genre', 'imdbRating', 'actions'];
  dataSource = new MatTableDataSource<MovieDto>();
  selection = new SelectionModel<MovieDto>(true, []);
  
  // Pagination
  totalMovies = 0;
  pageSize = 10;
  currentPage = 0;
  pageSizeOptions = [5, 10, 25, 50];

  // Filtering
  searchText = '';
  selectedGenre = '';
  selectedYear = '';
  genres: string[] = [];
  years: number[] = [];

  // Loading states
  loading = false;
  deleting = false;

  constructor(
    private movieService: MovieService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadMovies();
    this.loadFilterOptions();
  }

  loadMovies(): void {
    this.loading = true;

    this.movieService.getAllMovies(this.currentPage, this.pageSize).subscribe({
      next: (response: PageResponse<MovieDto>) => {
        this.dataSource.data = response.content;
        this.totalMovies = response.totalElements;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading movies:', error);
        this.notificationService.showError('Failed to load movies');
        this.loading = false;
      }
    });
  }

  loadFilterOptions(): void {
    // Load available genres
    this.movieService.getAvailableGenres().subscribe({
      next: (genres) => {
        this.genres = genres;
      },
      error: (error) => {
        console.error('Error loading genres:', error);
      }
    });

    // Load available years
    this.movieService.getAvailableYears().subscribe({
      next: (years) => {
        this.years = years.sort((a, b) => b - a); // Sort descending
      },
      error: (error) => {
        console.error('Error loading years:', error);
      }
    });
  }

  // Selection methods
  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected() 
      ? this.selection.clear() 
      : this.dataSource.data.forEach(row => this.selection.select(row));
  }

  // Event handlers
  onSearchChange(): void {
    this.currentPage = 0;
    this.loadMovies();
  }

  onFilterChange(): void {
    this.currentPage = 0;
    this.loadMovies();
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadMovies();
  }

  onSortChange(): void {
    this.currentPage = 0;
    this.loadMovies();
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedGenre = '';
    this.selectedYear = '';
    this.currentPage = 0;
    this.loadMovies();
  }

  // Movie actions
  viewMovieDetails(movie: MovieDto): void {
    this.dialog.open(MovieDetailsDialogComponent, {
      data: { movie },
      width: '800px',
      maxWidth: '90vw'
    });
  }

  editMovie(movie: MovieDto): void {
    const dialogRef = this.dialog.open(EditMovieDialogComponent, {
      data: { movie: { ...movie } }, // Create a copy
      width: '600px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateMovie(result);
      }
    });
  }

  updateMovie(movie: MovieDto): void {
    this.movieService.updateMovie(movie.id!, movie).subscribe({
      next: (updatedMovie) => {
        this.notificationService.showSuccess('Movie updated successfully');
        this.loadMovies();
      },
      error: (error) => {
        console.error('Error updating movie:', error);
        this.notificationService.showError('Failed to update movie');
      }
    });
  }

  deleteMovie(movie: MovieDto): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Movie',
        message: `Are you sure you want to delete "${movie.title}"?`,
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.performDeleteMovie(movie);
      }
    });
  }

  deleteSelectedMovies(): void {
    if (this.selection.selected.length === 0) {
      this.notificationService.showWarning('Please select movies to delete');
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Selected Movies',
        message: `Are you sure you want to delete ${this.selection.selected.length} selected movies?`,
        confirmText: 'Delete All',
        cancelText: 'Cancel',
        type: 'danger'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.performBulkDelete();
      }
    });
  }

  private performDeleteMovie(movie: MovieDto): void {
    this.deleting = true;
    
    this.movieService.deleteMovie(movie.id!).subscribe({
      next: () => {
        this.notificationService.showSuccess('Movie deleted successfully');
        this.loadMovies();
        this.selection.clear();
        this.deleting = false;
      },
      error: (error) => {
        console.error('Error deleting movie:', error);
        this.notificationService.showError('Failed to delete movie');
        this.deleting = false;
      }
    });
  }

  private performBulkDelete(): void {
    this.deleting = true;
    const movieIds = this.selection.selected.map(movie => movie.id!);
    
    this.movieService.deleteMovies(movieIds).subscribe({
      next: () => {
        this.notificationService.showSuccess(`${movieIds.length} movies deleted successfully`);
        this.loadMovies();
        this.selection.clear();
        this.deleting = false;
      },
      error: (error) => {
        console.error('Error deleting movies:', error);
        this.notificationService.showError('Failed to delete selected movies');
        this.deleting = false;
      }
    });
  }

  // Utility methods
  getGenreDisplay(genre: string): string {
    return genre.split(',').map(g => g.trim()).join(', ');
  }

  getRatingColor(rating: string): string {
    const numRating = parseFloat(rating);
    if (numRating >= 8) return 'primary';
    if (numRating >= 6) return 'accent';
    return 'warn';
  }
}
