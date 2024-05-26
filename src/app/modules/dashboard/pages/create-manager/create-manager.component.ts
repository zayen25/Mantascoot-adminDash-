import { Component } from '@angular/core';
import {RegisterRequest} from "../../../../services/models/register-request";
import {AuthenticationControllerService} from "../../../../services/services/authentication-controller.service";
import {ActivatedRoute, Router} from "@angular/router";
import {InformationControllerService} from "../../../../servicesInfo/services/information-controller.service";
import {InformationDto} from "../../../../servicesInfo/models/information-dto";

@Component({
  selector: 'app-create-manager',
  templateUrl: './create-manager.component.html',
  styleUrls: ['./create-manager.component.scss']
})
export class CreateManagerComponent{
  managerRequest: RegisterRequest = {phoneNumber: '', password: '', firstName: '', lastName: ''};
  errorMsg: string[] = [];

  constructor(
    private managerservice: AuthenticationControllerService,
    private router: Router,
  ) {
  }



  saveManager() {
    this.managerservice.registerManager({
      body: this.managerRequest
    }).subscribe({
      next: () => {
        this.router.navigate(['/manager']);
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
