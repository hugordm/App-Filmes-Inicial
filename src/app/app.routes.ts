import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { FilmesPage } from './filmes/filmes.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'filmes', component: FilmesPage }
];

