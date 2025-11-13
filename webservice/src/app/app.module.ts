import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import {RouterModule, Routes} from "@angular/router";
import { SettingComponent } from './components/setting/setting.component';
import { DealComponent } from './components/deal/deal.component';
import {AuthGuard} from "./guards/auth.guard";
import { AuthComponent } from './components/auth/auth.component';
import {HttpClientModule} from "@angular/common/http";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

const routes: Routes = [
  {path: 'auth', component: AuthComponent},
  {path: 'settings', canActivate: [AuthGuard], component: SettingComponent},
  {path: 'deals', component: DealComponent},
  {path: '', redirectTo: '/deals', pathMatch: 'full'}, // if user did not give us anything, redirect to products
  {path: '**', redirectTo: '/deals', pathMatch: 'full'} // if user give something that does not match a path, redirect to products
];

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
    SettingComponent,
    DealComponent,
    AuthComponent
  ],
  imports: [
    RouterModule.forRoot(routes),
    BrowserModule,
    RouterModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
