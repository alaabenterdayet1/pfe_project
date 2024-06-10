import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-statistique',
  templateUrl: './statistique.component.html',
  styleUrls: ['./statistique.component.scss'],
})
export class StatistiqueComponent implements OnInit {
  bassins: any = [];
  data: any;
  options: any;
  selectedBassin: any;
  selectedAttribute: any;
  sensors: any = [];
  values: any = [];
  dates: any = [];
  dateFrom: any;
  dateTo: any;
  today: any = new Date().toISOString().split('T')[0];
  constructor(
    private dashboardservice: DashboardService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getBassins();
    this.selectedAttribute = 'temperature';
  }
  getBassins() {
    this.dashboardservice.getlastIndicateursByBassin().subscribe((res) => {
      this.bassins = res;
      this.bassins.sort((a: any, b: any) => {
        const nameA = a?.bassin?.name?.toUpperCase();
        const nameB = b?.bassin?.name?.toUpperCase();
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      });
      this.selectBassin(this.bassins[0]);
    });
  }
  selectBassin(bassin: any, attribute = 'temperature') {
    this.selectedAttribute = attribute;
    this.selectedBassin = bassin;
    this.dashboardservice
      .getallIndicateursByBassin(bassin.bassin.name)
      .subscribe((res) => {
        this.sensors = res;
        this.sensors = this.sensors.filter((sensor: any) => {
          const sensorDate = new Date(sensor.indicateurs.createdAt);
          const dateFrom = new Date(this.dateFrom);
          const dateTo = new Date(this.dateTo);

          sensorDate.setHours(0, 0, 0, 0);
          dateFrom.setHours(0, 0, 0, 0);
          dateTo.setHours(0, 0, 0, 0);

          if (this.dateFrom && this.dateTo) {
            return sensorDate >= dateFrom && sensorDate <= dateTo;
          } else if (this.dateFrom) {
            return sensorDate >= dateFrom;
          }
          else if (this.dateTo) {
            return sensorDate <= dateTo;
          }
          return true;
        });

        this.values = this.sensors.map((sensor: any) => {
          if (this.selectedAttribute == 'temperature')
            return sensor.indicateurs.temperature;
          else if (this.selectedAttribute == 'ph') return sensor.indicateurs.pH;
          else if (this.selectedAttribute == 'niveau')
            return sensor.indicateurs.niveau;
          else if (this.selectedAttribute == 'nitrate')
            return sensor.indicateurs.nitrate;
          else if (this.selectedAttribute == 'nitrite')
            return sensor.indicateurs.nitrite;
          else if (this.selectedAttribute == 'salt')
            return sensor.indicateurs.salt;
        });
        this.dates = this.sensors.map((sensor: any) =>
          this.convertDate(sensor.indicateurs.createdAt)
        );
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue(
          '--text-color-secondary'
        );
        const surfaceBorder =
          documentStyle.getPropertyValue('--surface-border');
        this.data = {
          labels: this.dates,
          datasets: [
            {
              label: this.selectedAttribute,
              data: this.values,
              fill: false,
              borderColor: documentStyle.getPropertyValue('--blue-500'),
              tension: 0.4,
            },
          ],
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
