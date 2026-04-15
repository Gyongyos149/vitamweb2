/*
* File:app.routes.ts
* Author: Szücs Gyöngyi
* Copyright: 2026, Szücs Gyöngyi
* Group: SzoftII-E
* Date: 2026-04-15
* Github: https://github.com/gyongyos149/
* Licenc: MIT
*/
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { Products} from './components/products/products';
import { AboutComponent } from './components/about/about';
import { LoginComponent } from './components/login/login';
import { Nopage } from './components/nopage/nopage';  

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'products', component: Products },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: Nopage }
];