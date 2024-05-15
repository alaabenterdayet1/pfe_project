import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  BASE_PATH = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  getlastIndicateursByBassin(): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/lastIndicateursByBassin'
    );
  }
  toggleStatus(body: any): Observable<any> {
    return this.http.put<any>(
      this.BASE_PATH + '/bassins/toggleBassinStatus',
      body
    );
  }
  getallIndicateursByBassin(bassinname: any): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/allIndicateursByBassinName/' + bassinname
    );
  }
}
