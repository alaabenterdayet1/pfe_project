import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent {
  _id: string = '';
  usernamePlaceholder: any;
  emailPlaceholder: any;
  constructor(private activeRoute: ActivatedRoute, private userService: UserService, private authService: AuthService) {
    this.activeRoute.params.subscribe(params => {
      this._id = params['id'];
    });
  }

  form: FormGroup = new FormGroup({
    username: new FormControl({ value: '', disabled: true }),
    newPassword: new FormControl(),
    oldPassword: new FormControl(),
    rePassword: new FormControl(),
    email: new FormControl({ value: '', disabled: true })
  });

  ngOnInit(): void {
    console.log(this.authService.getConnectedUser());
    this.getUserById();
  }

  getUserById() {
    this.userService.getUserById(this.authService.getConnectedUser().userId ).subscribe((user: User) => {
      this.form.get('username')?.setValue(user.username);
      this.form.get('email')?.setValue(user.email);
      this.usernamePlaceholder = this.authService.getConnectedUser().username; 
      this.emailPlaceholder = this.authService.getConnectedUser().email;
    })
  }


  updateUserData() {
    this.authService.updatePassword(this.form.value).subscribe((res) => {
      console.log(res);
      Swal.fire({
        title: "Succés!",
        text: "Le mot de passe a été modifié avec succés.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000
      });
    }, (err) => {
      console.log(err);
      Swal.fire({
        title: "erreur!",
        text: err.error.error,
        icon: "error",
        showConfirmButton: false,
        timer: 2000
      });
    });
  }
}
