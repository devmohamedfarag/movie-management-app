import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { environment } from '../../../environments/environment';
import { OmdbSearchParams, OmdbSearchResponse, OmdbMovieDetails } from '../../shared/models/omdb.models';



@Injectable({
  providedIn: 'root'
})
export class OmdbService {
  private readonly apiUrl = 'http://localhost:8080/api/admin/omdb';

  constructor(private http: HttpClient) {}

  searchMovies(params: OmdbSearchParams): Observable<OmdbSearchResponse> {
    let httpParams = new HttpParams()
      .set('s', params.s);

    if (params.type) {
      httpParams = httpParams.set('type', params.type);
    }
    if (params.y) {
      httpParams = httpParams.set('y', params.y);
    }
    if (params.page) {
      httpParams = httpParams.set('page', params.page.toString());
    }

    return this.http.get<OmdbSearchResponse>(`${this.apiUrl}/search`, { params: httpParams });
  }

  getMovieDetails(imdbId: string): Observable<OmdbMovieDetails> {
    return this.http.get<OmdbMovieDetails>(`${this.apiUrl}/movie/${imdbId}`);
  }
}