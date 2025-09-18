export interface RatingDto {
  score: number;
  movieId: number;
  userId: number;
}

export interface RatingResponseDto {
  score: number;
  movieTitle: string;
  username: string;
}