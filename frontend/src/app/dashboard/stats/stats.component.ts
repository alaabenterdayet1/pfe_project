import { Component, OnInit } from '@angular/core';
import { DashboardService } from 'src/app/services/dashboard.service';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.scss'],
})
export class StatsComponent implements OnInit {
  constructor(private dashboardservice: DashboardService) { }
  data: any;
  options: any;
  values: any;
  dates: any[] = [];
  selectedAttribute: string = 'Temperature';
  dataSets: any[] = [];
  attributes = ['Temperature', 'PH', 'Niveau', 'Nitrate', 'Nitrite', 'Salt'];
  date: any = new Date().toISOString().split('T')[0];
  today: any = new Date().toISOString().split('T')[0];
  ngOnInit() {
    this.selectBassin();
  }

  selectBassin(attribute = 'Temperature') {
    this.selectedAttribute = attribute;
    this.dashboardservice.getAllIndicateursByBassin(this.date).subscribe((res) => {
      let sensors = res;
    
      this.dataSets = [];
      const bassinGroups: { [bassinName: string]: any[] } = {};

      // Group indicateurs by bassin
      sensors.forEach((element: any) => {
        if (!bassinGroups[element.bassin.name]) {
          bassinGroups[element.bassin.name] = [];
        }
        bassinGroups[element.bassin.name].push(...element.indicateurs);
      });

      // Helper function to generate random color
      const getRandomColor = () => {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
          color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
      };

      // Prepare datasets for the chart
      Object.keys(bassinGroups).forEach((bassinName) => {
        const hourlyValues: number[] = Array(24).fill(null);

        // Group indicateurs by hour for each bassin
        bassinGroups[bassinName].forEach((sensor: any) => {
          const date = new Date(sensor.createdAt);
          const hour = date.getHours();

          if (this.selectedAttribute === 'Temperature')
            hourlyValues[hour] = sensor.temperature;
          if (this.selectedAttribute === 'PH')
            hourlyValues[hour] = sensor.pH;
          if (this.selectedAttribute === 'Niveau')
            hourlyValues[hour] = sensor.niveau;
          if (this.selectedAttribute === 'Nitrate')
            hourlyValues[hour] = sensor.nitrate;
          if (this.selectedAttribute === 'Nitrite')
            hourlyValues[hour] = sensor.nitrite;
          if (this.selectedAttribute === 'Salt')
            hourlyValues[hour] = sensor.salt;
        });

        this.dataSets.push({
          label: bassinName,
          data: hourlyValues,
          fill: false,
          borderColor: getRandomColor(),
          tension: 0.4,
        });
      });

      // Generate labels for each hour
      this.dates = Array.from({ length: 24 }, (_, i) => `${i}:00`);

      const documentStyle = getComputedStyle(document.documentElement);
      const textColor = documentStyle.getPropertyValue('--text-color');
      const textColorSecondary = documentStyle.getPropertyValue(
        '--text-color-secondary'
      );
      const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

      this.data = {
        labels: this.dates,
        datasets: this.dataSets,
      };

      this.options = {
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
          legend: {
            labels: {
              color: textColor,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: textColorSecondary,
            },
            grid: {
              color: surfaceBorder,
              drawBorder: false,
            },
          },
          y: {
            ticks: {
              color: textColorSecondary,
            },
            grid: {
              color: surfaceBorder,
              drawBorder: false,
            },
          },
        },
      };
      console.log(this.dataSets);
      console.log(this.dates);
    });
  }

  convertDate(isoDateString: any) {
    const date = new Date(isoDateString);

    // Extract the year, month, and day
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // getUTCMonth() returns 0-11, so we add 1
    const day = String(date.getUTCDate()).padStart(2, '0'); // getUTCDate() returns the day of the month

    // Format the date as YYYY-MM-DD
    const formattedDate = `${year}-${month}-${day}`;
    return formattedDate;
  }
}
