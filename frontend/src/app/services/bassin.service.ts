import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BassinService {
  BaseUrl = environment.apiBaseUrl + '/bassins';
  constructor(private http: HttpClient) {}

  getBassins(): Observable<any[]> {
    return this.http.get<any[]>(this.BaseUrl + '/getAllBassins');
  }

  addBassin(body: any): Observable<any> {
    return this.http.post<any[]>(this.BaseUrl + '/addBassin', body);
  }

  updateBassin(body: any, id: any): Observable<any> {
    return this.http.put<any[]>(`${this.BaseUrl}/updateBassin/${id}`, body);
  }

  deleteBassin(body: any): Observable<any> {
    return this.http.delete<any[]>(
      this.BaseUrl + '/deleteBassinById/' + body?._id
    );
  }

  getBassinById(id: string): Observable<any> {
    return this.http.get<any>(`${this.BaseUrl}/getBassinById/${id}`);
  }
}
