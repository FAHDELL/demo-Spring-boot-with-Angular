import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  public username!: any;
  public password!: string;
  public role: any;
  public authenticated = false;
  public users: any = {
    admin: ['STUDENT', 'ADMIN'],
    user1: ['STUDENT'],
  };

  constructor(private router: Router) {}

  public login(username: string, password: string) {
    if (this.users[username] && password == '1234') {
      this.username = username;
      this.role = this.users[username];
      this.authenticated = true;
      return true;
    } else {
      return false;
    }
  }

  logout() {
    this.authenticated = false;
    this.username = undefined;
    this.role = undefined;
    this.router.navigateByUrl('/login');
  }
}
