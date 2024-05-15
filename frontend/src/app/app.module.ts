import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SignupComponent } from './authentication/signup/signup.component';
import { NavbarComponent } from './generalComponents/navbar/navbar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from './generalComponents/sidebar/sidebar.component';
import { FooterComponent } from './generalComponents/footer/footer.component';
import { SearchComponent } from './users/search/search.component';
import { HttpClientModule } from '@angular/common/http';
import { UpdateComponent } from './users/update/update.component';
import { SigninComponent } from './authentication/signin/signin.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SensorModalComponent } from './modals/sensor-modal/sensor-modal.component';
import { MatDialogModule } from '@angular/material/dialog';
import { AddComponent } from './users/add/add.component';
import { DeleteComponent } from './bassins/delete/delete.component';
import { StatistiqueComponent } from './statistique/statistique.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ChartModule } from 'primeng/chart';

@NgModule({
  declarations: [
    AppComponent,
    SignupComponent,
    NavbarComponent,
    SidebarComponent,
    FooterComponent,
    SearchComponent,
    UpdateComponent,
    SigninComponent,
    DashboardComponent,
    SensorModalComponent,
    AddComponent,
    DeleteComponent,
    StatistiqueComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatSlideToggleModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    ChartModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
