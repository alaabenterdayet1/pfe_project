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
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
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
import { ManageBassinsComponent } from './bassins/manage-bassins/manage-bassins.component';
import { AddBassinComponent } from './bassins/add/add.component';
import { EditBassinComponent } from './bassins/edit/edit.component';
import { ManageIndicateursComponent } from './indicateurs/manage-indicateurs/manage-indicateurs.component';
import { AddIndicateurComponent } from './indicateurs/add-indicateur/add-indicateur.component';
import { EditIndicateurComponent } from './indicateurs/edit-indicateur/edit-indicateur.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { BassinsComponent } from './dashboard/bassins/bassins.component';
import { StatsComponent } from './dashboard/stats/stats.component';
import { DashboardUsersComponent } from './dashboard/dashboard-users/dashboard-users.component';
import { WeatherComponent } from './dashboard/weather/weather.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password.component';
import { TokenInterceptor } from './services/token.interceptor';
import { CounterCardsComponent } from './dashboard/counter-cards/counter-cards.component';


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
    AddBassinComponent,
    DeleteComponent,
    StatistiqueComponent,
    CounterCardsComponent,
    ManageBassinsComponent,
    EditBassinComponent,
    ManageIndicateursComponent,
    AddIndicateurComponent,
    EditIndicateurComponent,
    BassinsComponent,
    StatsComponent,
    DashboardUsersComponent,
    WeatherComponent,
    ForgotPasswordComponent,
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
    MatPaginatorModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
