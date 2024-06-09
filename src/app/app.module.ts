import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientJsonpModule, HttpClientModule} from "@angular/common/http";
import { LoginComponent } from './pages/login/login.component';
import {CommonModule  } from "@angular/common";
import {FormsModule} from "@angular/forms";
import {CodeInputModule} from 'angular-code-input';
import {HttpTokenInterceptor} from "./services/interceptor/http-token.interceptor";
import {DashboardModule} from "./modules/dashboard/dashboard.module";
import {GoogleMapsModule} from "@angular/google-maps";

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CommonModule,
    FormsModule,
    CodeInputModule,
    DashboardModule,
    GoogleMapsModule,
    HttpClientJsonpModule
  ],
  providers: [
    HttpClient,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpTokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
