import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';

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
    email: new FormControl()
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
    }, (err) => {
      console.log(err);
    });
  }

}
