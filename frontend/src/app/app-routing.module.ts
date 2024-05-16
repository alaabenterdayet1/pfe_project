import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './authentication/signup/signup.component';
import { SearchComponent } from './users/search/search.component';
import { UpdateComponent } from './users/update/update.component';
import { SigninComponent } from './authentication/signin/signin.component';
import { AuthGuardService } from './services/auth-guard.service';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StatistiqueComponent } from './statistique/statistique.component';

const routes: Routes = [
  {
    path: 'signup',
    component: SignupComponent,
    data: { loggedIn: false },
    canActivate: [AuthGuardService],
  },
  {
    path: 'signin',
    component: SigninComponent,
    data: { loggedIn: false },
    canActivate: [AuthGuardService],
  },
  {
    path: 'users',
    component: SearchComponent,
    data: { loggedIn: true, expectedRole: ['user'] },
    canActivate: [AuthGuardService],
  },
  { path: 'users/update/:id', component: UpdateComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { loggedIn: true, expectedRole: ['user'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'statistique',
    component: StatistiqueComponent,
    data: { loggedIn: true, expectedRole: ['user'] },
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
