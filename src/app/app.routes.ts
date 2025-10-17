import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ToyDetailComponent } from './components/toy-detail/toy-detail';
import { CartComponent } from './components/cart/cart';
import { ProfileComponent } from './components/profile/profile';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'toys/:id', component: ToyDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'profile', component: ProfileComponent },
  { path: '**', redirectTo: '' }
];
