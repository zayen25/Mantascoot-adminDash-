import { Component } from '@angular/core';
import {RegisterRequest} from "../../../../services/models/register-request";
import {AuthenticationControllerService} from "../../../../services/services/authentication-controller.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-create-admin',
  templateUrl: './create-admin.component.html',
  styleUrls: ['./create-admin.component.scss']
})
export class CreateAdminComponent {
  adminRequest: RegisterRequest = {phoneNumber: '', password: '', firstName: '', lastName: ''};
  errorMsg: string[] = [];

  constructor(
    private adminservice: AuthenticationControllerService,
    private router: Router,
  ) {
  }



  saveAdmin() {
    this.adminservice.registerAdmin({
      body: this.adminRequest
    }).subscribe({
      next: () => {
        this.router.navigate(['/admin']);
      },
      error: (err) => {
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
