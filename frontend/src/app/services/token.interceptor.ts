import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get the token from localStorage
    const token = localStorage.getItem('id_token');

    // Check if the request URL is for the weather API
    const isWeatherApiRequest = req.url.includes('api.openweathermap.org');

    // Clone the request to add the new header, conditionally adding the Authorization header
    const clonedRequest = isWeatherApiRequest ? req : req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });

    // Pass on the cloned request instead of the original request
    return next.handle(clonedRequest);
  }
}
