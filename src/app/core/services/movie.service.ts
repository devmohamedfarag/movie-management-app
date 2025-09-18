import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MovieDto, PageResponse } from '../../shared/models/movie.models';

export interface MovieSearchParams {
  page: number;
  size: number;
  search?: string;
  genre?: string;
  year?: string;
  sortBy?: string;
  sortDirection?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly apiUrl = `http://localhost:8080/api`;
  private moviesSubject = new BehaviorSubject<MovieDto[]>([]);
  public movies$ = this.moviesSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Get all movies with pagination and filtering
  getAllMovies(pageNumber: Number,pageSize: Number): Observable<PageResponse<MovieDto>> {
    let httpParams = new HttpParams();
    
  
      httpParams = httpParams.set('page', pageNumber.toString())
                            .set('size', pageSize.toString());
      

    return this.http.get<PageResponse<MovieDto>>(`${this.apiUrl}/movies`, { params: httpParams });
  }

  // Get single movie by ID
  getMovieById(id: number): Observable<MovieDto> {
    return this.http.get<MovieDto>(`${this.apiUrl}/movies/${id}`);
  }

  // Add new movie
  addMovie(movie: MovieDto): Observable<MovieDto> {
    return this.http.post<MovieDto>(`${this.apiUrl}/admin/movies`, movie);
  }

  // Update existing movie
  updateMovie(id: number, movie: MovieDto): Observable<MovieDto> {
    return this.http.put<MovieDto>(`${this.apiUrl}/admin/movies/${id}`, movie);
  }

  // Delete single movie
  deleteMovie(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/movies/${id}`);
  }

  // Bulk delete movies
  deleteMovies(ids: number[]): Observable<void> {
    return this.http.request<void>('delete', `${this.apiUrl}/admin/movies/bulk`, {
      body: { ids }
    });
  }

  // Get total movies count
  getTotalMoviesCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/movies/count`);
  }

  // Get available genres
  getAvailableGenres(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/movies/genres`);
  }

  // Get available years
  getAvailableYears(): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}/movies/years`);
  }

  // Search movies by title
  searchMovies(query: string): Observable<MovieDto[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<MovieDto[]>(`${this.apiUrl}/movies/search`, { params });
  }

  // Get popular movies
  getPopularMovies(limit: number = 10): Observable<MovieDto[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<MovieDto[]>(`${this.apiUrl}/movies/popular`, { params });
  }

  // Get movies by genre
  getMoviesByGenre(genre: string, page: number = 0, size: number = 10): Observable<PageResponse<MovieDto>> {
    const params = new HttpParams()
      .set('genre', genre)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<PageResponse<MovieDto>>(`${this.apiUrl}/movies/by-genre`, { params });
  }
}
