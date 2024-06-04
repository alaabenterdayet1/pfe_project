import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
})
export class AddComponent {
  constructor(private authService: AuthService, private router: Router) { }

  form: FormGroup = new FormGroup({
    username: new FormControl(),
    password: new FormControl(),
    email: new FormControl(),
    repassword: new FormControl(),
    role: new FormControl('user'),
  });

  ngOnInit() { }

  signup() {
    this.authService.registerUser({ ...this.form.value, profile: this.form.get('username')?.value }).subscribe(
      (res) => {
        this.authService.enregistrerToken(res.token, res.user);
          Swal.fire({
            title: "Succés!",
            text: "L'utilisateur a été crée.",
            icon: "success",
            showConfirmButton: false,
            timer: 2000
          });
          this.router.navigate(['/']);
      },
      (err) => {
        Swal.fire({
          title: "Erreur!",
          text: "Il y a une erreur lors de la création de l'utilisateur.",
          icon: "error",
          showConfirmButton: false,
          timer: 2000
        });
      }
    );
  }
}

