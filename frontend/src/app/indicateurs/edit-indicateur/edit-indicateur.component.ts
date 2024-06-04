import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BassinService } from 'src/app/services/bassin.service';
import { IndicateurService } from 'src/app/services/indicateur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-indicateur',
  templateUrl: './edit-indicateur.component.html',
  styleUrls: ['./edit-indicateur.component.scss'],
})
export class EditIndicateurComponent {
  id: any;
  bassins: any[] = [];
  constructor(
    private indicateurService: IndicateurService,
    private bassinService: BassinService,
    private activatedRoute: ActivatedRoute,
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
    this.id = this.activatedRoute.snapshot.paramMap.get('id') as string;
    this.indicateurService.getIndicateurById(this.id).subscribe(
      (res) => {
        this.form.patchValue(res);
      },
      (err) => {
        console.log(err);
      }
    );
    this.getAllBassins()
  }

  edit() {
    this.indicateurService.updateIndicateur(this.form.value, this.id).subscribe(
      (res) => {
        Swal.fire({
          title: "Succés!",
          text: "L'indicateur a été modifié.",
          icon: "success",
          showConfirmButton: false,
          timer:2000
        });
        this.router.navigate(['/indicateurs']);
      },
      (err) => {
        console.log(err);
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
