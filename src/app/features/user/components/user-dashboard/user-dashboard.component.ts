import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { RatingComponent } from '../movie-rating/rating.component';
import { MovieDto } from '../../../../shared/models/movie.models';
/*
interface MovieDto {
  id: number;
  title: string;
  year: number;
  type: string;
  director: string;
  actors: string;
  poster: string;
  imdbId: string;
}*/

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, RatingComponent],
  templateUrl: 'user-dashboard.component.html',
  styleUrl:    'user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {
  private http = inject(HttpClient);
  baseUrl = 'http://localhost:8080';

  movies: MovieDto[] = [];
  selectedMovie?: MovieDto;
  displayedColumns: string[] = ['poster', 'title', 'year', 'actions'];

  ngOnInit(): void {
    this.loadMovies();
  }

  // Load movies from DB (paginated)
  loadMovies(page: number = 0, size: number = 10) {
    const params = new HttpParams().set('page', page).set('size', size);
    this.http.get<any>(`${this.baseUrl}/api/movies`, { params })
      .subscribe({
        next: (res) => this.movies = res.content || res,
        error: (err) => console.error(err)
      });
  }

  // View movie details
  viewDetails(id: number) {
    this.http.get<MovieDto>(`${this.baseUrl}/api/movies/${id}`)
      .subscribe({
        next: (res) => this.selectedMovie = res,
        error: (err) => console.error(err)
      });
  }
}
