import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { provideRouter } from '@angular/router';
import { Product } from './Components/products/products';
import { ProductdDetails } from './Components/productd-details/productd-details';
import { Navbar } from './Components/navbar/navbar';
import { Registration } from './Components/registration/registration';
import { Login } from './Components/login/login';
import { authGuardeGuard } from './guards/auth-guarde-guard';
import { preventGuardeGuard } from './guards/prevent-guarde-guard';
import { Search } from './Components/search/search';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Contact } from './Components/contact/contact';
import { NotFound } from './Components/not-found/not-found';
import { CartComponent } from './Components/cart/cart';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'registration', component: Registration, canActivate: [preventGuardeGuard] },
  { path: 'login', component: Login, canActivate: [preventGuardeGuard] },
  { path: 'products', component: Product, canActivate: [authGuardeGuard] },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'home', component: Home, canActivate: [authGuardeGuard] },
  { path: 'products/:id', component: ProductdDetails, canActivate: [authGuardeGuard] },
  { path: 'search', component: Search, canActivate: [authGuardeGuard] },
  { path: 'cart', component: CartComponent, canActivate: [authGuardeGuard] },
  { path: '**', component: NotFound },
];

@NgModule({
  imports: [RouterModule.forRoot(routes), ProductdDetails, Navbar, Registration],
  exports: [RouterModule]
})
export class AppRoutingModule { }
