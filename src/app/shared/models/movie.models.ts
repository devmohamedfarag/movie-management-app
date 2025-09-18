export interface MovieDto {
  id?: number;
  title: string;
  year: number;
  type: string;
  director: string;
  actors: string;
  poster: string;
  imdbId: string;
}

export interface OmdbMovieResponse {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
  Director: string;
  Actors: string;
}

export interface OmdbMovieByIdResponse extends OmdbMovieResponse {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Writer: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Ratings: any[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export interface PageMovieDto {
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
  size: number;
  content: MovieDto[];
  number: number;
  numberOfElements: number;
  empty: boolean;
}


export interface MovieSearchParams {
  page: number;
  size: number;
  search?: string;
  genre?: string;
  year?: string;
  sortBy?: string;
  sortDirection?: string;
}

export interface UserDto {
  id?: number;
  username: string;
  email: string;
  role: 'ADMIN' | 'USER';
  status: 'ACTIVE' | 'INACTIVE' | 'BANNED';
  createdAt?: Date;
  lastLogin?: Date;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// omdb.models.ts
export interface OmdbMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OmdbSearchResponse {
  Search?: OmdbMovie[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface OmdbMovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Array<{Source: string, Value: string}>;
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}