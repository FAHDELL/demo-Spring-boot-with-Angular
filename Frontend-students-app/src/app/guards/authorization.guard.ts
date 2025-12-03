import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Injectable({
  providedIn: 'root',
})
export class AuthorizationGuard implements CanActivate {
  constructor(
    private authService: AuthenticationService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const authorizeRoles: string[] = route.data?.['roles'] ?? [];
    const roles: string[] = this.authService.role ?? [];

    //console.log('roles utilisateur :', roles);
    //console.log('roles autorisés :', authorizeRoles);

    const authorize = roles.some((role) => authorizeRoles.includes(role));

    if (!authorize) {
      this.router.navigateByUrl('/login');
    }

    return authorize;
  }
}
