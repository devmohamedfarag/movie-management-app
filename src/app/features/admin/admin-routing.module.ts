import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { MovieManagementComponent } from './components/movie-management/movie-management.component';
import { OmdbSearchComponent } from './components/omdb-search/omdb-search.component';

const routes: Routes = [
   {
      path: '',
      component: AdminDashboardComponent,
      children: [
        { path: '', redirectTo: 'movies', pathMatch: 'full' },
        { path: 'movies', component: MovieManagementComponent },
        { path: 'search', component: OmdbSearchComponent },
      ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }