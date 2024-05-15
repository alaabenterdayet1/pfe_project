import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { SensorModalComponent } from '../modals/sensor-modal/sensor-modal.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  bassins: any = [];

  constructor(
    private dashboardservice: DashboardService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getBassins();
  }

  toggleStatus(bassin: any) {
    this.dashboardservice.toggleStatus(bassin).subscribe((res) => {
      this.getBassins();
    });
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

  openDialog(bassinname: any) {
    const dialogRef = this.dialog.open(SensorModalComponent, {
      data: { name: bassinname },
      width: '1500px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }
}
