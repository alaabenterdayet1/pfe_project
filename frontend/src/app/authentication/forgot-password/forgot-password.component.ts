import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  form: FormGroup = new FormGroup({
    email: new FormControl()
  });

  sendCode() {
    this.authService.sendCode(this.form.value).subscribe(
      (res) => {
        Swal.fire({
          title: "Succés!",
          text: "Un mail a été envoyé a " + this.form.value.email + ".",
          icon: "success",
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['/signin']);
      },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: err.error.error,
          icon: "error",
          showConfirmButton: false,
          timer: 2000
        });
      }
    );
  }
}
