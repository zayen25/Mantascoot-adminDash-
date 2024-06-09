import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {AuthenticationRequest} from "../../services/models/authentication-request";
import {AuthenticationControllerService} from "../../services/services/authentication-controller.service";
import {AuthenticationResponse} from "../../services/models/authentication-response";
import {TokenService} from "../../services/token/token.service";


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  authRequest: AuthenticationRequest = { phoneNumber: '', password: '' };
  errorMsg: string[] = [];
  isLoading = false;

  constructor(
    private router: Router,
    private authService: AuthenticationControllerService,
    private tokenService: TokenService
  ) {}

  login() {
    if (!this.authRequest.phoneNumber || !this.authRequest.password) {
      this.errorMsg = ['Veuillez remplir tous les champs'];
      return;
    }

    this.errorMsg = [];
    this.isLoading = true;

    this.authService.authenticate({ body: this.authRequest }).subscribe({
      next: (res: AuthenticationResponse) => {
        //console.log(res)
        this.tokenService.token = res.access_token as string;
        this.isLoading = false;
        this.router.navigate(['accueil']);
      },
      error: (err) => {
        this.isLoading = false;
        switch (err.status) {
          case 404:
            this.errorMsg = ['Utilisateur non trouvé'];
            break;
          case 400:
            this.errorMsg = ['Requête incorrecte'];
            break;
          case 401:
            this.errorMsg = ['Authentification échouée'];
            break;
          default:
            this.errorMsg = [err.error?.message || 'Une erreur est survenue'];
        }
      }
    });
  }
}
