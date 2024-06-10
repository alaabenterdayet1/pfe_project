import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.scss']
})
export class UpdateComponent implements OnInit {
  _id: string = '';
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
    console.log(this._id);
    this.getUserById();
  }

  getUserById() {
    this.userService.getUserById(this._id).subscribe((user: User) => {
      this.form.get('username')?.setValue(user.username);
      this.form.get('email')?.setValue(user.email);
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
