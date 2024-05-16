import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { DashboardService } from 'src/app/services/dashboard.service';

export interface DialogData {
  name: string;
}

@Component({
  selector: 'app-sensor-modal',
  templateUrl: './sensor-modal.component.html',
  styleUrls: ['./sensor-modal.component.scss'],
})
export class SensorModalComponent implements OnInit {
  sensors: any = [];
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private dashboardservice: DashboardService
  ) {}
  ngOnInit(): void {
    this.dashboardservice
      .getallIndicateursByBassin(this.data.name)
      .subscribe((res) => {
        this.sensors = res;
      });
  }
}
