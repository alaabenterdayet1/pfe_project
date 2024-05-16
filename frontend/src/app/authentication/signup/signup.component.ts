import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router) {}

  form: FormGroup = new FormGroup({
    username: new FormControl(),
    password: new FormControl(),
    email: new FormControl(),
    repassword: new FormControl(),
  });

  ngOnInit() {}

  signup() {
    console.log(this.form.value);
    this.authService.registerUser(this.form.value).subscribe(
      (res) => {
        console.log(res);
        if (res.token) {
          this.authService.enregistrerToken(res.token, res.user);
          this.router.navigate(['/']);
        }
      },
      (err) => {
        console.log(err);
      }
    );
  }
}
