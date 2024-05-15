import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  authToken: any;
  user: any;

  BASE_PATH = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  loggedIn() {
    //const helper = new JwtHelperService();
    this.loadToken();
    const token: string = this.authToken;
    return token != null; //&& !helper.isTokenExpired(token);
  }

  registerUser(user: any): Observable<any> {
    return this.http.post<any>(this.BASE_PATH + '/auth/register', user);
  }

  login(cordonnes: any): Observable<any> {
    return this.http.post<any>(this.BASE_PATH + '/auth/login', cordonnes);
  }

  getProfile(): Observable<any> {
    return this.http.get<any>(this.BASE_PATH + '/users/profile');
  }

  getRole() {
    let jwt = localStorage.getItem('id_token');
    if (jwt == null) return null;
    jwt = jwt.substring(4);
    let jwtData = jwt.split('.')[1];
    let decodedJwtJsonData = window.atob(jwtData);
    let decodedJwtData = JSON.parse(decodedJwtJsonData);
    return decodedJwtData.role;
  }

  getConnectedUser() {
    let jwt = localStorage.getItem('id_token');
    if (jwt == null) return null;
    jwt = jwt.substring(4);
    let jwtData = jwt.split('.')[1];
    let decodedJwtJsonData = window.atob(jwtData);
    let decodedJwtData = JSON.parse(decodedJwtJsonData);
    return decodedJwtData;
  }

  loadToken() {
    this.authToken = localStorage.getItem('id_token');
  }

  enregistrerToken(token: any, user: any) {
    localStorage.setItem('id_token', token);
    this.authToken = token;
    this.user = user;
  }
  logout() {
    this.authToken = null;
    this.user = null;
    localStorage.clear();
  }
  getToken() {
    return localStorage.getItem('id_token');
  }

  savePassword(body: any): Observable<any> {
    return this.http.post<any>(this.BASE_PATH + '/users/savePassword', body);
  }

  checkPassword(body: any): Observable<any> {
    return this.http.post<any>(this.BASE_PATH + '/users/checkPassword', body);
  }

  checkPasswordAvailability(body: any): Observable<any> {
    return this.http.post<any>(
      this.BASE_PATH + '/users/checkPasswordAvailability',
      body
    );
  }
}
