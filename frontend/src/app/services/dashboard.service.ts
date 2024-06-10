import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  BASE_PATH = environment.apiBaseUrl;

  private apiKey = '3ff86336912ed5c36dc90529e09fef02'; // Replace with your OpenWeatherMap API key
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) { }

  getWeather(city: string, country: string): Observable<any> {
    const url = `${this.apiUrl}?q=${city},${country}&units=metric&appid=${this.apiKey}`;
    return this.http.get(url);
  }

  getlastIndicateursByBassin(): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/lastIndicateursByBassinFrontend'
    );
  }

  getAllIndicateursByBassin(date: any): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/allIndicateursByBassinFrontend',
      {
        params: {
          date
        }
      }
    );
  }
  toggleStatus(body: any): Observable<any> {
    return this.http.put<any>(
      this.BASE_PATH + '/bassins/toggleBassinStatus/' + body._id,
      body
    );
  }
  getallIndicateursByBassin(bassinname: any): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/allIndicateursByBassinName/' + bassinname
    );
  }

  getallIndicateursByAllBassin(): Observable<any> {
    return this.http.get<any>(
      this.BASE_PATH + '/indicateurs/allIndicateursByAllBassin'
    );
  }
}
