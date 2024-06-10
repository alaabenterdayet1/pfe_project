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
  weatherDescriptionTranslations: { [key: string]: string } = {
    'clear sky': 'ciel dégagé',
    'few clouds': 'quelques nuages',
    'scattered clouds': 'nuages dispersés',
    'broken clouds': 'nuages fragmentés',
    'shower rain': 'averse de pluie',
    'rain': 'pluie',
    'thunderstorm': 'orage',
    'snow': 'neige',
    'mist': 'brume',
    'overcast clouds': 'nuages couverts',
  };

  getTranslatedDescription(description: string): string {
    return this.weatherDescriptionTranslations[description] || description;
  }
}
