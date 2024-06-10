import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SensorModalComponent } from 'src/app/modals/sensor-modal/sensor-modal.component';
import { AuthService } from 'src/app/services/auth.service';
import { BassinService } from 'src/app/services/bassin.service';
import { DashboardService } from 'src/app/services/dashboard.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-bassins',
  templateUrl: './manage-bassins.component.html',
  styleUrls: ['./manage-bassins.component.scss'],
})
export class ManageBassinsComponent {
  bassins: any = [];

  constructor(
    private dashboardservice: DashboardService,
    private bassinservice: BassinService,
    public dialog: MatDialog,
    public authService: AuthService
  ) { }

  ngOnInit(): void {
    this.getBassins();
  }

  toggleStatus(bassin: any) {
    console.log(bassin);
    this.dashboardservice.toggleStatus(bassin).subscribe((res) => {
      this.getBassins();
    },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: err.error.message,
          icon: "error",
          timer: 2000,
          showConfirmButton: false
        });
      })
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

  deleteBassin(bassin: any) {
    Swal.fire({
      title: "Confirmer",
      text: "Etes-vous sûr de vouloir supprimer ce bassin?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.bassinservice.deleteBassin(bassin).subscribe((res) => {
          Swal.fire({
            title: "Supprimé!",
            text: "Le bassin a été supprimé.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });
          this.getBassins();
        }, (err) => {
          Swal.fire({
            title: "Erreur!",
            text: err.error.message,
            icon: "error",
            timer: 2000,
            showConfirmButton: false
          });
        })
      }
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
  isadmin() {
    return this.authService.getRole() == 'admin';
  }


}
