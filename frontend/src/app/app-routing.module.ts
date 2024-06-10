import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './authentication/signup/signup.component';
import { SearchComponent } from './users/search/search.component';
import { UpdateComponent } from './users/update/update.component';
import { SigninComponent } from './authentication/signin/signin.component';
import { AuthGuardService } from './services/auth-guard.service';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StatistiqueComponent } from './statistique/statistique.component';
import { ManageBassinsComponent } from './bassins/manage-bassins/manage-bassins.component';
import { AddBassinComponent } from './bassins/add/add.component';
import { EditBassinComponent } from './bassins/edit/edit.component';
import { ManageIndicateursComponent } from './indicateurs/manage-indicateurs/manage-indicateurs.component';
import { AddIndicateurComponent } from './indicateurs/add-indicateur/add-indicateur.component';
import { EditIndicateurComponent } from './indicateurs/edit-indicateur/edit-indicateur.component';
import { AddComponent } from './users/add/add.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password.component';
import { AccountComponent } from './account/account.component';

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
    path: 'forgot',
    component: ForgotPasswordComponent,
    data: { loggedIn: false },
    canActivate: [AuthGuardService],
  },

  // Manage users
  {
    path: 'users',
    component: SearchComponent,
    data: { loggedIn: true, expectedRole: ['admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'users/add',
    component: AddComponent,
    data: { loggedIn: true, expectedRole: ['admin'] },
    canActivate: [AuthGuardService],
  },
  { path: 'users/update/:id', component: UpdateComponent, 
    data: { loggedIn: true, expectedRole: ['admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },

  // Manage bassins
  {
    path: 'bassins',
    component: ManageBassinsComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'bassins/add',
    component: AddBassinComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'bassins/edit/:id',
    component: EditBassinComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },

  // Manage indicateurs
  {
    path: 'indicateurs',
    component: ManageIndicateursComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'indicateurs/add',
    component: AddIndicateurComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'indicateurs/edit/:id',
    component: EditIndicateurComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'statistique',
    component: StatistiqueComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },
  {
    path: 'account',
    component: AccountComponent,
    data: { loggedIn: true, expectedRole: ['user', 'admin'] },
    canActivate: [AuthGuardService],
  },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' },

  


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
