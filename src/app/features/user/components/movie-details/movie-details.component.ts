import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../../core/services/auth.service';
import { MovieService } from '../../../../core/services/movie.service';
import { RatingService } from '../../../../core/services/rating.service';
import { MovieDto } from '../../../../shared/models/movie.models';
import { RatingResponseDto, RatingDto } from '../../../../shared/models/rating.models';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-movie-details',
    imports: [
    CommonModule,
    MatSnackBarModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
     MatProgressSpinnerModule
  ],
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.css']
})
export class MovieDetailsComponent implements OnInit {
  movie: MovieDto | null = null;
  ratings: RatingResponseDto[] = [];
  userRating: number = 0;
  averageRating: number = 0;
  loading = true;
  ratingLoading = false;
  error = '';
  currentUserId: number = 1; // You should get this from AuthService

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private ratingService: RatingService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    if (movieId) {
      this.loadMovieDetails(movieId);
      this.loadMovieRatings(movieId);
    } else {
      this.error = 'Invalid movie ID';
      this.loading = false;
    }
  }

  loadMovieDetails(movieId: number): void {
    this.movieService.getMovieById(movieId).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load movie details';
        this.loading = false;
        console.error('Error loading movie:', error);
      }
    });
  }

  loadMovieRatings(movieId: number): void {
    this.ratingService.getRatingsForMovie(movieId).subscribe({
      next: (ratings) => {
        this.ratings = ratings;
        this.calculateAverageRating();
        this.findUserRating();
      },
      error: (error) => {
        console.error('Error loading ratings:', error);
      }
    });
  }

  calculateAverageRating(): void {
    if (this.ratings.length === 0) {
      this.averageRating = 0;
      return;
    }

    const sum = this.ratings.reduce((acc, rating) => acc + rating.score, 0);
    this.averageRating = sum / this.ratings.length;
  }

  findUserRating(): void {
    // In a real app, you'd get the current username from AuthService
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      const userRating = this.ratings.find(r => r.username === currentUser.username);
      this.userRating = userRating ? userRating.score : 0;
    }
  }

  onRatingChange(rating: number): void {
    if (!this.movie) return;

    this.ratingLoading = true;

    const ratingDto: RatingDto = {
      score: rating,
      movieId: this.movie.id!,
      userId: this.currentUserId
    };

    this.ratingService.addRating(ratingDto).subscribe({
      next: (response) => {
        this.userRating = rating;
        this.loadMovieRatings(this.movie!.id!); // Refresh ratings
        this.ratingLoading = false;
        
        this.snackBar.open(
          `Your rating of ${rating} stars has been saved!`,
          'Close',
          { duration: 3000 }
        );
      },
      error: (error) => {
        this.ratingLoading = false;
        this.snackBar.open(
          'Failed to save rating. Please try again.',
          'Close',
          { duration: 3000 }
        );
        console.error('Error saving rating:', error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/user']);
  }

  getStarIcon(index: number): string {
    if (index < this.averageRating) {
      return 'star';
    } else if (index < this.averageRating + 0.5) {
      return 'star_half';
    } else {
      return 'star_border';
    }
  }

  getRatingDistribution(): { stars: number; count: number; percentage: number }[] {
    const distribution = [1, 2, 3, 4, 5].map(stars => ({
      stars,
      count: this.ratings.filter(r => r.score === stars).length,
      percentage: 0
    }));

    const total = this.ratings.length;
    distribution.forEach(item => {
      item.percentage = total > 0 ? (item.count / total) * 100 : 0;
    });

    return distribution.reverse(); // Show 5 stars first
  }
}