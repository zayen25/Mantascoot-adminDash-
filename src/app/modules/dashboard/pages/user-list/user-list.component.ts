import {Component, OnInit} from '@angular/core';
import {AppUserControllerService} from "../../../../services/services/app-user-controller.service";
import {Router} from "@angular/router";
import {AppUserDto} from "../../../../services/models/app-user-dto";
import {InformationDto} from "../../../../servicesInfo/models/information-dto";
import {InformationControllerService} from "../../../../servicesInfo/services/information-controller.service";
import {TokenService} from "../../../../services/token/token.service";
import {
  GetInformationByAppUserId$Params
} from "../../../../servicesInfo/fn/information-controller/get-information-by-app-user-id";

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit{

  clientResponse: Array<AppUserDto> = [];
  informationResponse: { [key: number]: InformationDto } = {};
    constructor(
    private userService: AppUserControllerService,
    private infomanager: InformationControllerService,
    private router: Router,
    private tokenService: TokenService
  ) {
  }

  ngOnInit(): void {
    this.findAllClients();
  }

  private findAllClients() {
    this.userService.getAllClients().subscribe({
      next:(clients)=>{
        this.clientResponse = clients;
      }
    });
  }

  private findInformationByAppUserId() {
    this.clientResponse.forEach(client => {
      if (client.appUserId !== undefined) {
        const params: GetInformationByAppUserId$Params = {
          appUserId: client.appUserId,
          Authorization: this.tokenService.token
        };
        this.infomanager.getInformationByAppUserId(params).subscribe({
          next: (info) => {
            if (client.appUserId !== undefined) {
              this.informationResponse[client.appUserId] = info;
            }
          },
          error: (err) => {
            console.error(`Error fetching information for client ID ${client.appUserId}:`, err);
          }
        });
      } else {
        console.error(`Manager ID is undefined for client:`, client);
      }
    });
  }
}
