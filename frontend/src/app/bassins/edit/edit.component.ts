import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BassinService } from 'src/app/services/bassin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss'],
})
export class EditBassinComponent {
  id: any;
  constructor(
    private bassinService: BassinService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  form: FormGroup = new FormGroup({
    name: new FormControl(),
    status: new FormControl(),
  });

  ngOnInit() {
    this.id = this.activatedRoute.snapshot.paramMap.get('id') as string;
    this.bassinService.getBassinById(this.id).subscribe(
      (res) => {
        this.form.patchValue(res);
      },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: err,
          icon: "error",
          showConfirmButton: false,
          timer: 2000
        });
      }
    );
  }

  edit() {
    this.bassinService.updateBassin(this.form.value, this.id).subscribe(
      (res) => {
        Swal.fire({
          title: "Succés!",
          text: "Le bassin a été modifié.",
          icon: "success",
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['/bassins']);
      },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: err.error.message,
          icon: "error",
          showConfirmButton: false,
          timer: 2000
        });
      }
    );
  }
}
