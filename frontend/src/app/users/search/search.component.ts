import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  users: User[] = [];
  constructor(private userService: UserService) { }
  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.userService.getUsers().subscribe((users: User[]) => {
      this.users = users;
    });
  }

  deleteUser(id: string) {
    Swal.fire({
      title: "Confirmer",
      text: "Etes-vous sûr de vouloir supprimer cet utilisateur?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.deleteUserByID(id).subscribe(() => {
          Swal.fire({
            title: "Supprimé!",
            text: "L'utilisateur a été supprimé.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });
          this.getUsers();
        }, (err) => {
          Swal.fire({
            title: "Erreur!",
            text: "Il y a une erreur lors de la suppression de l'utilisateur.",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
          });
        })
      }
    });

  }
}
