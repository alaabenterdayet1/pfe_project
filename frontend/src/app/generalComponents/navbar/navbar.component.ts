import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ListenerService } from 'src/app/services/listener.service';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'], // Assuming Bootstrap is imported globally or here
})
export class NavbarComponent implements OnInit {
  loggedIn: boolean = false;

  constructor(
    private authService: AuthService,
    private listener: ListenerService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.loggedIn = this.authService.loggedIn();
    this.listener.connected.subscribe((res) => {
      this.loggedIn = true;
    });
  }
  logout() {
    console.log('logout')
    this.authService.logout();
    this.loggedIn = false;
    this.router.navigate(['/signin']);
  }
}
