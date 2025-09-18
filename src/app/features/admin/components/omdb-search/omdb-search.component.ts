import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { SelectionModel } from '@angular/cdk/collections';
import { MovieService } from '../../../../core/services/movie.service';
import { OmdbService } from '../../../../core/services/omdb.service';
import { MovieDto } from '../../../../shared/models/movie.models';
import { OmdbMovie, OmdbSearchResponse } from '../../../../shared/models/omdb.models';
import { MovieDetailsDialogComponent } from '../../../movie-details-dialog/movie-details-dialog.component';
import { NotificationService } from '../../../../core/services/notification.service';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatChipsModule } from "@angular/material/chips";
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';



@Component({
  selector: 'app-omdb-search',
  templateUrl: './omdb-search.component.html',
  styleUrls: ['./omdb-search.component.css'],
  imports: [ReactiveFormsModule ,MatInputModule, MatTooltipModule, MatFormFieldModule,MatSelectModule, MatCardModule, MatIconModule, MatCheckboxModule, MatProgressSpinnerModule, MatChipsModule]
})
export class OmdbSearchComponent implements OnInit {
  searchForm: FormGroup;
  searchResults: OmdbMovie[] = [];
  selection = new SelectionModel<OmdbMovie>(true, []);
  
  // Pagination
  totalResults = 0;
  currentPage = 1;
  itemsPerPage = 10;
  
  // Loading states
  searching = false;
  addingMovies = false;
  
  // Search types
  searchTypes = [
    { value: '', label: 'All' },
    { value: 'movie', label: 'Movies' },
    { value: 'series', label: 'TV Series' },
    { value: 'episode', label: 'Episodes' }
  ];

  constructor(
    private fb: FormBuilder,
    private omdbService: OmdbService,
    private movieService: MovieService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {
    this.searchForm = this.createSearchForm();
  }

  ngOnInit(): void {
    // Perform initial search with popular movies
    this.searchMovies('batman');
  }

  private createSearchForm(): FormGroup {
    return this.fb.group({
      query: ['', [Validators.required, Validators.minLength(2)]],
      type: [''],
      year: ['', [Validators.min(1900), Validators.max(new Date().getFullYear())]],
      page: [1]
    });
  }

  // Search methods
  onSearch(): void {
    if (this.searchForm.valid) {
      const query = this.searchForm.get('query')?.value?.trim();
      if (query) {
        this.currentPage = 1;
        this.searchForm.patchValue({ page: 1 });
        this.searchMovies(query);
      }
    }
  }

  searchMovies(query: string): void {
    this.searching = true;
    this.selection.clear();
    
    const searchParams = {
      s: query,
      type: this.searchForm.get('type')?.value || undefined,
      y: this.searchForm.get('year')?.value || undefined,
      page: this.currentPage
    };

    this.omdbService.searchMovies(searchParams).subscribe({
      next: (response: OmdbSearchResponse) => {
        if (response.Response === 'True') {
          this.searchResults = response.Search || [];
          this.totalResults = parseInt(response.totalResults || '0');
        } else {
          this.searchResults = [];
          this.totalResults = 0;
          this.notificationService.showWarning(response.Error || 'No movies found');
        }
        this.searching = false;
      },
      error: (error) => {
        console.error('OMDB search error:', error);
        this.searchResults = [];
        this.totalResults = 0;
        this.notificationService.showError('Failed to search movies from OMDB');
        this.searching = false;
      }
    });
  }

  // Pagination methods
  onPageChange(page: number): void {
    if (page >= 1 && page <= this.getTotalPages()) {
      this.currentPage = page;
      const query = this.searchForm.get('query')?.value;
      if (query) {
        this.searchMovies(query);
      }
    }
  }

  getTotalPages(): number {
    return Math.ceil(this.totalResults / this.itemsPerPage);
  }

  getPageNumbers(): number[] {
    const totalPages = this.getTotalPages();
    const pages: number[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (this.currentPage > 4) {
        pages.push(-1); // Ellipsis
      }
      
      const start = Math.max(2, this.currentPage - 2);
      const end = Math.min(totalPages - 1, this.currentPage + 2);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (this.currentPage < totalPages - 3) {
        pages.push(-1); // Ellipsis
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  }

  // Selection methods
  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.searchResults.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected() 
      ? this.selection.clear() 
      : this.searchResults.forEach(movie => this.selection.select(movie));
  }

  // Movie actions
  viewMovieDetails(movie: OmdbMovie): void {
    this.omdbService.getMovieDetails(movie.imdbID).subscribe({
      next: (movieDetails) => {
        this.dialog.open(MovieDetailsDialogComponent, {
          data: { movie: this.convertOmdbToMovieDto(movieDetails) },
          width: '800px',
          maxWidth: '90vw'
        });
      },
      error: (error) => {
        console.error('Error fetching movie details:', error);
        this.notificationService.showError('Failed to load movie details');
      }
    });
  }

  addSelectedMovies(): void {
    if (this.selection.selected.length === 0) {
      this.notificationService.showWarning('Please select movies to add');
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Add Selected Movies',
        message: `Are you sure you want to add ${this.selection.selected.length} selected movies to your database?`,
        confirmText: 'Add Movies',
        cancelText: 'Cancel',
        type: 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.performAddMovies();
      }
    });
  }

  addSingleMovie(movie: OmdbMovie): void {
    this.addingMovies = true;
    
    // First get detailed information
    this.omdbService.getMovieDetails(movie.imdbID).subscribe({
      next: (movieDetails) => {
        const movieDto = this.convertOmdbToMovieDto(movieDetails);
        
        this.movieService.addMovie(movieDto).subscribe({
          next: (savedMovie) => {
            this.notificationService.showSuccess(`"${movieDetails.Title}" added successfully`);
            this.addingMovies = false;
          },
          error: (error) => {
            console.error('Error adding movie:', error);
            if (error.status === 409) {
              this.notificationService.showWarning(`"${movieDetails.Title}" already exists in your database`);
            } else {
              this.notificationService.showError(`Failed to add "${movieDetails.Title}"`);
            }
            this.addingMovies = false;
          }
        });
      },
      error: (error) => {
        console.error('Error fetching movie details:', error);
        this.notificationService.showError('Failed to fetch movie details');
        this.addingMovies = false;
      }
    });
  }

  private performAddMovies(): void {
    this.addingMovies = true;
    const selectedMovies = [...this.selection.selected];
    let addedCount = 0;
    let errorCount = 0;
    let processedCount = 0;

    selectedMovies.forEach(movie => {
      this.omdbService.getMovieDetails(movie.imdbID).subscribe({
        next: (movieDetails) => {
          const movieDto = this.convertOmdbToMovieDto(movieDetails);
          
          this.movieService.addMovie(movieDto).subscribe({
            next: (savedMovie) => {
              addedCount++;
              processedCount++;
              this.checkBulkAddCompletion(selectedMovies.length, processedCount, addedCount, errorCount);
            },
            error: (error) => {
              errorCount++;
              processedCount++;
              this.checkBulkAddCompletion(selectedMovies.length, processedCount, addedCount, errorCount);
            }
          });
        },
        error: (error) => {
          errorCount++;
          processedCount++;
          this.checkBulkAddCompletion(selectedMovies.length, processedCount, addedCount, errorCount);
        }
      });
    });
  }

  private checkBulkAddCompletion(total: number, processed: number, added: number, errors: number): void {
    if (processed === total) {
      this.addingMovies = false;
      this.selection.clear();
      
      if (added > 0 && errors === 0) {
        this.notificationService.showSuccess(`All ${added} movies added successfully`);
      } else if (added > 0 && errors > 0) {
        this.notificationService.showWarning(`${added} movies added, ${errors} failed or already exist`);
      } else {
        this.notificationService.showError('Failed to add movies');
      }
    }
  }

  private convertOmdbToMovieDto(omdbMovie: any): MovieDto {
    return {
      title: omdbMovie.Title,
      year: omdbMovie.Year,
      director: omdbMovie.Director,
      actors: omdbMovie.Actors,
      poster: omdbMovie.Poster !== 'N/A' ? omdbMovie.Poster : '',
      imdbId: omdbMovie.imdbID,
      type: omdbMovie.Type
    };
  }

  // Utility methods
  clearSearch(): void {
    this.searchForm.reset({
      query: '',
      type: '',
      year: '',
      page: 1
    });
    this.searchResults = [];
    this.totalResults = 0;
    this.currentPage = 1;
    this.selection.clear();
  }

  getRatingColor(rating: string): string {
    if (rating === 'N/A') return 'basic';
    const numRating = parseFloat(rating);
    if (numRating >= 8) return 'primary';
    if (numRating >= 6) return 'accent';
    return 'warn';
  }

  truncateText(text: string, maxLength: number): string {
    if (!text || text === 'N/A') return 'Not available';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }
}