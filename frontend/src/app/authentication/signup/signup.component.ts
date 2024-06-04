import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ListenerService } from 'src/app/services/listener.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router, private listener: ListenerService) { }

  form: FormGroup = new FormGroup({
    username: new FormControl(),
    password: new FormControl(),
    email: new FormControl(),
    repassword: new FormControl(),
  });

  ngOnInit() { }

  signup() {
    this.authService.registerUser({ ...this.form.value, profile: this.form.value.username }).subscribe(
      (res) => {
        this.authService.enregistrerToken(res.token, res.user);
        this.listener.connected.next(true);
        this.router.navigate(['/']);
        Swal.fire({
          title: 'Bienvenue!',
          text: "Votre compte a été crée avec succés. Vous êtes connecté.",
          icon: 'success',
          showConfirmButton: false,
          timer: 2000,
        });
      },
      (err) => {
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
