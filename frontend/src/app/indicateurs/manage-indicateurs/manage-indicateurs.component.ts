import { Component } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ExportService } from 'src/app/services/export.service';
import { IndicateurService } from 'src/app/services/indicateur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-indicateurs',
  templateUrl: './manage-indicateurs.component.html',
  styleUrls: ['./manage-indicateurs.component.scss'],
})
export class ManageIndicateursComponent {
  paginatedIndicateurs: any[] = [];
  totalIndicateurs: number = 0;
  pageSize: number = 10;
  currentPage: number = 0;
  indicateurs: any = [];
  allIndicateurs: any = [];

  constructor(private indicateurservice: IndicateurService, private excelExportService: ExportService) { }



  ngOnInit(): void {
    this.getIndicateurs();
    this.getAllIndicateurs()
  }

  getIndicateurs() {
    this.indicateurservice
      .getPaginatedIndicateurs(this.currentPage + 1, this.pageSize)
      .subscribe((res: any) => {
        this.indicateurs = res.indicateurs;
        this.totalIndicateurs = res.totalIndicateurs;
        this.updatePaginatedIndicateurs();
      });
  }

  getAllIndicateurs() {
    this.indicateurservice
      .getIndicateurs()
      .subscribe((res: any) => {
        this.allIndicateurs = res;
      });
  }

  deleteIndicateur(indicateur: any) {
    Swal.fire({
      title: "Confirmer",
      text: "Etes-vous sûr de vouloir supprimer cet indicateur?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.indicateurservice.deleteIndicateur(indicateur).subscribe((res) => {
          this.indicateurs = [];
          this.getIndicateurs();
          Swal.fire({
            title: "Supprimé!",
            text: "L'indicateur a été supprimé.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });
        }, (err) => {
          console.log(err);
          Swal.fire({
            title: "Erreur!",
            text: "Il y a une erreur lors de la suppression de l'indicateur.",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
          });

        })
      }
    })
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.getIndicateurs();
  }

  updatePaginatedIndicateurs(): void {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedIndicateurs = this.indicateurs.slice(startIndex, endIndex);
  }

  exportIndicators(): void {
    console.log(this.indicateurs)
    this.excelExportService.exportToExcel(this.allIndicateurs, 'Indicators');
  }
}
