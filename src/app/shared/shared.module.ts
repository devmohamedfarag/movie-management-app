import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Angular Material Modules
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    ConfirmDialogComponent,
     ReactiveFormsModule,
    FormsModule
  ],
  exports: [
    ConfirmDialogComponent,
    // Export Material modules for use in other modules
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
     ReactiveFormsModule,
    FormsModule
  ]
})
export class SharedModule { }