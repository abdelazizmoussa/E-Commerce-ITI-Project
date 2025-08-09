import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';

import { Products } from './Components/Product/products/products';
import { Order } from './Components/Product/order/order';
import { Cart } from './Components/Product/cart/cart';
import { LoginComponent } from './Components/Identity/Login/Login.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './Components/Home/Home.component';
import { RegisterComponent } from './Components/Identity/Register/Register.component';

@NgModule({
  declarations: [
    App,
    Products,
    Order,
    Cart,
    LoginComponent,
    HomeComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
