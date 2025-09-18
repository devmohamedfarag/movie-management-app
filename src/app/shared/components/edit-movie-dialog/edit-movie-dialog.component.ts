import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MovieDto } from '../../models/movie.models';
import { CommonModule } from '@angular/common';

export interface EditMovieDialogData {
    movie: MovieDto;
}

@Component({
    selector: 'app-edit-movie-dialog',
    template: `
    <div class="edit-movie-dialog">
      <div mat-dialog-title class="dialog-header">
        <h2>Edit Movie</h2>
        <button mat-icon-button mat-dialog-close>
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <mat-dialog-content class="dialog-content">
        <form [formGroup]="movieForm" class="movie-form">
          <div class="form-row">
            <!-- Title -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Title</mat-label>
              <input matInput formControlName="title" placeholder="Movie title">
              <mat-error *ngIf="movieForm.get('title')?.hasError('required')">
                Title is required
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-row two-columns">
            <!-- Year -->
            <mat-form-field appearance="outline">
              <mat-label>Year</mat-label>
              <input matInput formControlName="year" type="number" placeholder="2023">
              <mat-error *ngIf="movieForm.get('year')?.hasError('required')">
                Year is required
              </mat-error>
              <mat-error *ngIf="movieForm.get('year')?.hasError('min')">
                Year must be after 1800
              </mat-error>
              <mat-error *ngIf="movieForm.get('year')?.hasError('max')">
                Year cannot be in the future
              </mat-error>
            </mat-form-field>

            <!-- Runtime -->
            <mat-form-field appearance="outline">
              <mat-label>Runtime</mat-label>
              <input matInput formControlName="runtime" placeholder="120 min">
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Genre -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Genre</mat-label>
              <input matInput formControlName="genre" placeholder="Action, Drama, Thriller">
              <mat-error *ngIf="movieForm.get('genre')?.hasError('required')">
                Genre is required
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Director -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Director</mat-label>
              <input matInput formControlName="director" placeholder="Director name">
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Actors -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Actors</mat-label>
              <textarea matInput formControlName="actors" 
                        placeholder="Actor 1, Actor 2, Actor 3"
                        rows="2"></textarea>
            </mat-form-field>
          </div>

          <div class="form-row two-columns">
            <!-- Language -->
            <mat-form-field appearance="outline">
              <mat-label>Language</mat-label>
              <input matInput formControlName="language" placeholder="English">
            </mat-form-field>

            <!-- Country -->
            <mat-form-field appearance="outline">
              <mat-label>Country</mat-label>
              <input matInput formControlName="country" placeholder="USA">
            </mat-form-field>
          </div>

          <div class="form-row two-columns">
            <!-- IMDb Rating -->
            <mat-form-field appearance="outline">
              <mat-label>IMDb Rating</mat-label>
              <input matInput formControlName="imdbRating" type="number" 
                     step="0.1" min="0" max="10" placeholder="8.5">
              <mat-error *ngIf="movieForm.get('imdbRating')?.hasError('min')">
                Rating must be at least 0
              </mat-error>
              <mat-error *ngIf="movieForm.get('imdbRating')?.hasError('max')">
                Rating cannot exceed 10
              </mat-error>
            </mat-form-field>

            <!-- IMDb ID -->
            <mat-form-field appearance="outline">
              <mat-label>IMDb ID</mat-label>
              <input matInput formControlName="imdbId" placeholder="tt1234567">
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Poster URL -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Poster URL</mat-label>
              <input matInput formControlName="poster" placeholder="https://...">
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Awards -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Awards</mat-label>
              <textarea matInput formControlName="awards" 
                        placeholder="Academy Award for Best Picture..."
                        rows="2"></textarea>
            </mat-form-field>
          </div>

          <div class="form-row">
            <!-- Plot -->
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Plot Summary</mat-label>
              <textarea matInput formControlName="plot" 
                        placeholder="Movie plot summary..."
                        rows="4"></textarea>
            </mat-form-field>
          </div>

          <!-- Poster Preview -->
          <div class="poster-preview" *ngIf="movieForm.get('poster')?.value">
            <h4>Poster Preview:</h4>
            <img [src]="movieForm.get('poster')?.value" 
                 [alt]="movieForm.get('title')?.value"
                 class="preview-image"
                 onerror="this.style.display='none'">
          </div>
        </form>
      </mat-dialog-content>

      <mat-dialog-actions class="dialog-actions">
        <button mat-button mat-dialog-close>Cancel</button>
        <button mat-raised-button 
                color="primary" 
                [disabled]="!movieForm.valid"
                (click)="onSave()">
          <mat-icon>save</mat-icon>
          Save Changes
        </button>
      </mat-dialog-actions>
    </div>
  `,
    styleUrls: ['./edit-movie-dialog.component.css'],
    imports: [MatIconModule, MatDialogModule, CommonModule, ReactiveFormsModule, FormsModule, MatFormFieldModule]
})
export class EditMovieDialogComponent implements OnInit {
    movieForm: FormGroup;

    constructor(
        public dialogRef: MatDialogRef<EditMovieDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: EditMovieDialogData,
        private fb: FormBuilder
    ) {
        this.movieForm = this.createMovieForm();
    }

    ngOnInit(): void {
        this.populateForm();
    }

    private createMovieForm(): FormGroup {
        const currentYear = new Date().getFullYear();

        return this.fb.group({
            title: ['', [Validators.required]],
            year: ['', [Validators.required, Validators.min(1800), Validators.max(currentYear)]],
            genre: ['', [Validators.required]],
            director: [''],
            actors: [''],
            plot: [''],
            poster: [''],
            imdbRating: ['', [Validators.min(0), Validators.max(10)]],
            imdbId: [''],
            runtime: [''],
            language: [''],
            country: [''],
            awards: ['']
        });
    }

    private populateForm(): void {
        this.movieForm.patchValue({
            title: this.data.movie.title,
            year: this.data.movie.year,
            director: this.data.movie.director,
            actors: this.data.movie.actors,
            poster: this.data.movie.poster,
            imdbId: this.data.movie.imdbId,

        });
    }

    onSave(): void {
        if (this.movieForm.valid) {
            const updatedMovie: MovieDto = {
                ...this.data.movie,
                ...this.movieForm.value
            };

            this.dialogRef.close(updatedMovie);
        }
    }
}