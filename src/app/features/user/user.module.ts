// user.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

// Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { UserRoutingModule } from './user-routing.module';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
/*import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { UserMovieListComponent } from './components/user-movie-list/user-movie-list.component';
import { MovieDetailsComponent } from './components/movie-details/movie-details.component';*/

@NgModule({
  declarations: [
  /*  UserDashboardComponent,
    UserMovieListComponent,
    MovieDetailsComponent*/
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule,
     UserDashboardComponent,
     
    // Material Modules
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatSnackBarModule
  ]
})
export class UserModule { }