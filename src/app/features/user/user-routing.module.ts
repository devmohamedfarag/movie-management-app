import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { UserMovieListComponent } from './components/user-movie-list/user-movie-list.component';
import { MovieDetailsComponent } from './components/movie-details/movie-details.component';
import { UserMovieListComponent } from './components/movie-list/user-movie-list.component';

const routes: Routes = [
  { path: '', component: UserMovieListComponent },
  { path: 'movie/:id', component: MovieDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }