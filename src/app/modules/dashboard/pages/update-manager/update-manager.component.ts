import {Component, OnInit} from '@angular/core';
import {RegisterRequest} from "../../../../services/models/register-request";
import {AuthenticationControllerService} from "../../../../services/services/authentication-controller.service";
import {ActivatedRoute, Router} from "@angular/router";
import {InformationDto} from "../../../../servicesInfo/models/information-dto";
import {InformationControllerService} from "../../../../servicesInfo/services/information-controller.service";
import {TokenService} from "../../../../services/token/token.service";

@Component({
  selector: 'app-update-manager',
  templateUrl: './update-manager.component.html',
  styleUrls: ['./update-manager.component.scss']
})
export class UpdateManagerComponent implements OnInit{
  managerRequest: RegisterRequest = {phoneNumber: '', password: '', firstName: '', lastName: ''};
  infoRequest: InformationDto   = {firstName: '', lastName: '', email: ''};
  errorMsg: string[] = [];

  constructor(
    private managerservice: AuthenticationControllerService,
    private infoservice: InformationControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private tokenService: TokenService
  ) {
  }
  ngOnInit(): void {
    const appuserId = this.activatedRoute.snapshot.params['userId'];
    const authorizationToken = this.tokenService.token;
    if(appuserId){
      this.infoservice.getInformationByAppUserId({
        'appUserId': appuserId,
        'Authorization': authorizationToken
      }).subscribe({
        next:(user) =>{
          this.infoRequest = {
            informationId: user.informationId,
            firstName: user.firstName as string,
            lastName: user.lastName as string,
            email: user.email as string
          }
        }
      });
    }
  }

  saveManager() {
    const appuserId = this.activatedRoute.snapshot.params['userId'];
    const authorizationToken = this.tokenService.token;
    this.infoservice.updateInformationByAppUserId({
      'appUserId': appuserId,
      'Authorization': authorizationToken,
      body: this.infoRequest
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
