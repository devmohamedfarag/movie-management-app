import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MovieDto } from '../../shared/models/movie.models';

@Component({
  selector: 'app-movie-details-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <img [src]="data.poster" alt="{{ data.title }}" width="200" />
      <p><strong>Year:</strong> {{ data.year }}</p>
      <p><strong>Type:</strong> {{ data.type }}</p>
      <p><strong>Director:</strong> {{ data.director }}</p>
      <p><strong>Actors:</strong> {{ data.actors }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    mat-dialog-content { display: flex; flex-direction: column; gap: 8px; }
    img { border-radius: 8px; margin-bottom: 12px; }
  `]
})
export class MovieDetailsDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: MovieDto) {}
}
