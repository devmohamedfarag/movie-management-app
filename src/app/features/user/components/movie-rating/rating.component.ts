import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { RatingResponseDto, RatingDto } from '../../../../shared/models/rating.models';
/*
interface RatingDto {
  score: number;
  movieId: number;
}

interface RatingResponseDto {
  score: number;
  movieTitle: string;
  username: string;
}
*/
@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatInputModule],
  templateUrl: 'rating.component.html',
  styleUrl: 'rating.component.css'
})
export class RatingComponent implements OnInit {
  private http = inject(HttpClient);
  baseUrl = 'http://localhost:8080';

  @Input() movieId!: number;
  score: number = 0;
  ratings: RatingResponseDto[] = [];

  ngOnInit(): void {
    if (this.movieId) {
      this.loadRatings();
    }
  }

  loadRatings() {
    this.http.get<RatingResponseDto[]>(`${this.baseUrl}/api/ratings/movie/${this.movieId}`)
      .subscribe({
        next: (res) => this.ratings = res,
        error: (err) => console.error(err)
      });
  }

  submitRating() {
    const body: RatingDto = {
        score: this.score, movieId: this.movieId,
        userId: 0
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.post(`${this.baseUrl}/api/ratings`, body, { headers })
      .subscribe({
        next: () => {
          this.loadRatings();
          this.score = 0;
        },
        error: (err) => console.error(err)
      });
  }
}
