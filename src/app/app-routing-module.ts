import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// ...existing code...
import { LoginComponent } from './Components/Identity/Login/Login.component';
import { HomeComponent } from './Components/Home/Home.component';
import { RegisterComponent } from './Components/Identity/Register/Register.component';
import { Products } from './Components/Product/products/products';
import { Cart } from './Components/Product/cart/cart';
import { Order } from './Components/Product/order/order';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'products', component: Products },
  { path: 'carts', component: Cart },
  { path: 'orders', component: Order },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];





// ...existing code...

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
