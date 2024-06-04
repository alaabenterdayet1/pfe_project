import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { BassinService } from 'src/app/services/bassin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
})
export class AddBassinComponent {
  constructor(private bassinService: BassinService, private router: Router) {}

  form: FormGroup = new FormGroup({
    name: new FormControl(),
    status: new FormControl("active"),
  });

  ngOnInit() {}

  create() {
    this.bassinService.addBassin(this.form.value).subscribe(
      (res) => {
        Swal.fire({
          title: "Succés!",
          text: "Le bassin a été crée.",
          icon: "success",
          showConfirmButton: false,
          timer:2000
        });
        this.router.navigate(['/bassins']);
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
}
