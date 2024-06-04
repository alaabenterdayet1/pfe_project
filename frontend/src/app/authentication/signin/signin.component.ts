import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ListenerService } from 'src/app/services/listener.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss'],
})
export class SigninComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
    private listener: ListenerService
  ) {}

  form: FormGroup = new FormGroup({
    username: new FormControl(),
    password: new FormControl(),
  });

  signin() {
    const body = {
      email:
        this.form.value.username.indexOf('@') > -1
          ? this.form.value.username
          : '',
      username:
        this.form.value.username.indexOf('@') == -1
          ? this.form.value.username
          : '',
      password: this.form.value.password,
    };
    this.authService.login(body).subscribe(
      (res) => {
        console.log(res);
        if (res.token) {
          this.authService.enregistrerToken(res.token, res.user);
          this.listener.connected.next(true);
          this.router.navigate(['/']);
          //window.location.reload();
        }
      },
      (err) => {
        console.log(err)
        Swal.fire({
          title: 'Erreur!',
          text: err.error.error.toString(),
          icon: 'error',
          showConfirmButton: false,
          timer: 2000,
        });
      }
    );
  }
}
