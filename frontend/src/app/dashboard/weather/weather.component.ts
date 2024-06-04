import { Component } from '@angular/core';
import { DashboardService } from 'src/app/services/dashboard.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.scss']
})
export class WeatherComponent {
  weatherData: any;

  constructor(private weatherService: DashboardService) { }

  ngOnInit(): void {
    this.weatherService.getWeather('Midoun','TN').subscribe(data => {
      this.weatherData = data;
      console.log(this.weatherData)
    });
  }
}
