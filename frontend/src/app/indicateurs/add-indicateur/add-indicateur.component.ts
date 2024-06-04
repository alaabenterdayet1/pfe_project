import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BassinService } from 'src/app/services/bassin.service';
import { IndicateurService } from 'src/app/services/indicateur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-indicateur',
  templateUrl: './add-indicateur.component.html',
  styleUrls: ['./add-indicateur.component.scss'],
})
export class AddIndicateurComponent {
  bassins: any[] = [];
  constructor(
    private indicateurService: IndicateurService,
    private bassinService: BassinService,
    private router: Router
  ) {}

  form: FormGroup = new FormGroup({
    temperature: new FormControl(),
    pH: new FormControl(),
    nitrite: new FormControl(),
    nitrate: new FormControl(),
    level: new FormControl(),
    salt: new FormControl(),
    bassin: new FormControl(),
  });

  ngOnInit() {
    this.getAllBassins();
  }

  create() {
    this.indicateurService.addIndicateur(this.form.value).subscribe(
      (res) => {
        Swal.fire({
          title: "Succés!",
          text: "L'indicateur a été crée.",
          icon: "success",
          showConfirmButton: false,
          timer:2000
        });
        this.router.navigate(['/indicateurs']);
      },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: err.error.error,
          icon: "error",
          showConfirmButton: false,
          timer:2000
        });
      }
    );
  }

  getAllBassins() {
    this.bassinService.getBassins().subscribe(
      (res) => {
        console.log(res);
        this.bassins = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }
}
