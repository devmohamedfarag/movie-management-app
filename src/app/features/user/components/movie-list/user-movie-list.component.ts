import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { MovieService } from '../../../../core/services/movie.service';
import { MovieDto, PageMovieDto, PageResponse } from '../../../../shared/models/movie.models';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';       
import { MatPaginatorModule } from '@angular/material/paginator'; 
import { filter } from 'rxjs/operators';


@Component({
  selector: 'app-user-movie-list',
 imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSnackBarModule,
     MatFormFieldModule,   
    MatInputModule,
    MatProgressSpinnerModule,
    MatCardModule,      
    MatPaginatorModule 
  ],
    templateUrl: './user-movie-list.component.html',
  styleUrls: ['./user-movie-list.component.css']
})

export class UserMovieListComponent implements OnInit {
  movies: MovieDto[] = [];
  filteredMovies: MovieDto[] = [];
  searchControl = new FormControl('');
  loading = false;
  error = '';
  
  // Pagination
  currentPage = 0;
  pageSize = 12;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMovies();
    this.setupSearch();
  }

  loadMovies(): void {
    this.loading = true;
    this.error = '';

    this.movieService.getAllMovies(this.currentPage, this.pageSize).subscribe({
      next: (pageData: PageResponse<MovieDto>) => {
        this.movies = pageData.content;
        this.filteredMovies = [...this.movies];
        this.totalElements = pageData.totalElements;
        this.totalPages = pageData.totalPages;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load movies. Please try again.';
        this.loading = false;
        console.error('Error loading movies:', error);
      }
    });
  }
 setupSearch(): void {
  this.searchControl.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    filter((term): term is string => term !== null)  // 👈 type guard
  ).subscribe(searchTerm => {
    this.filterMovies(searchTerm);
  });
}

  filterMovies(searchTerm: string): void {
    if (!searchTerm || searchTerm.trim() === '') {
      this.filteredMovies = [...this.movies];
      return;
    }

    const term = searchTerm.toLowerCase().trim();
    this.filteredMovies = this.movies.filter(movie =>
      movie.title.toLowerCase().includes(term) ||
      movie.director.toLowerCase().includes(term) ||
      movie.actors.toLowerCase().includes(term) ||
      movie.year.toString().includes(term)
    );
  }

  viewMovieDetails(movie: MovieDto): void {
    this.router.navigate(['/user/movie', movie.id]);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadMovies();
  }

  getYearRange(): string {
    if (this.movies.length === 0) return '';
    
    const years = this.movies.map(m => m.year);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);
    
    return minYear === maxYear ? minYear.toString() : `${minYear} - ${maxYear}`;
  }

  getGenreCount(): number {
    const types = new Set(this.movies.map(m => m.type));
    return types.size;
  }
}
