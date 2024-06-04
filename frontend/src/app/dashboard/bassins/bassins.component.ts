import { Component } from '@angular/core';
import { BassinService } from 'src/app/services/bassin.service';
import { DashboardService } from 'src/app/services/dashboard.service';

@Component({
  selector: 'app-bassins',
  templateUrl: './bassins.component.html',
  styleUrls: ['./bassins.component.scss'],
})
export class BassinsComponent {
  bassins: any = [];

  constructor(
    private dashboardservice: DashboardService,
    private bassinservice: BassinService
  ) {}

  ngOnInit(): void {
    this.getBassins();
  }


  getBassins() {
    this.dashboardservice.getlastIndicateursByBassin().subscribe((res) => {
      this.bassins = res;
      this.bassins.sort((a: any, b: any) => {
        const nameA = a?.bassin?.name.toUpperCase();
        const nameB = b?.bassin?.name.toUpperCase();
        return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
      });
    });
  }

}
