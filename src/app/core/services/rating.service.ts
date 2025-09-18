import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RatingDto, RatingResponseDto } from '../../shared/models/rating.models';

@Injectable({
  providedIn: 'root'
})
export class RatingService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

 
  addRating(rating: RatingDto): Observable<RatingResponseDto> {
    return this.http.post<RatingResponseDto>(`${this.apiUrl}/ratings`, rating);
  }

  getRatingsForMovie(movieId: number): Observable<RatingResponseDto[]> {
    return this.http.get<RatingResponseDto[]>(`${this.apiUrl}/ratings/movie/${movieId}`);
  }
}