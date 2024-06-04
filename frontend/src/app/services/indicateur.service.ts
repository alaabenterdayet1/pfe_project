import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class IndicateurService {
  BaseUrl = environment.apiBaseUrl + '/indicateurs';

  constructor(private http: HttpClient) { }

  getIndicateurs(): Observable<any[]> {
    return this.http.get<any[]>(this.BaseUrl + '/getAllIndicateurs');
  }

  getPaginatedIndicateurs(page: any, limit: any): Observable<any[]> {
    return this.http.get<any[]>(this.BaseUrl + '/getPaginatedIndicateurs', {
      params: {
        page: page,
        limit: limit,
      },
    });
  }

  addIndicateur(body: any): Observable<any> {
    return this.http.post<any[]>(this.BaseUrl + '/addIndicateur', body);
  }

  updateIndicateur(body: any, id: any): Observable<any> {
    return this.http.put<any[]>(`${this.BaseUrl}/updateIndicateur/${id}`, body);
  }

  deleteIndicateur(body: any): Observable<any> {
    console.log(body);
    return this.http.delete<any[]>(
      this.BaseUrl + '/deleteIndicateur/' + body?._id
    );
  }

  getIndicateurById(id: string): Observable<any> {
    return this.http.get<any>(`${this.BaseUrl}/getIndicateurById/${id}`);
  }
}
