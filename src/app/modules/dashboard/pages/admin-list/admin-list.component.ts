import {Component, OnInit} from '@angular/core';
import {AppUserDto} from "../../../../services/models/app-user-dto";
import {AppUserControllerService} from "../../../../services/services/app-user-controller.service";
import {Router} from "@angular/router";
import {InformationDto} from "../../../../servicesInfo/models/information-dto";
import {InformationControllerService} from "../../../../servicesInfo/services/information-controller.service";
import {TokenService} from "../../../../services/token/token.service";
import {
  GetInformationByAppUserId$Params
} from "../../../../servicesInfo/fn/information-controller/get-information-by-app-user-id";

@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.scss']
})
export class AdminListComponent implements OnInit{

  adminResponse: Array<AppUserDto> = [];
  informationResponse: { [key: number]: InformationDto } = {};
  constructor(
    private userService: AppUserControllerService,
    private infomanager: InformationControllerService,
    private router: Router,
    private tokenService: TokenService
  ) {
  }

  ngOnInit(): void {
    this.findAllAdmins();
  }

  private findAllAdmins() {
    this.userService.getAllAdmins().subscribe({
      next:(admins)=>{
        this.adminResponse = admins;
        this.findInformationByAppUserId();
      },
      error: (err) => {
        console.error('Error fetching admin:', err);
      }
    });
  }

  private findInformationByAppUserId() {
    this.adminResponse.forEach(admin => {
      if (admin.appUserId !== undefined) {
        const params: GetInformationByAppUserId$Params = {
          appUserId: admin.appUserId,
          Authorization: this.tokenService.token
        };
        this.infomanager.getInformationByAppUserId(params).subscribe({
          next: (info) => {
            if (admin.appUserId !== undefined) {
              this.informationResponse[admin.appUserId] = info;
            }
          },
          error: (err) => {
            console.error(`Error fetching information for admin ID ${admin.appUserId}:`, err);
          }
        });
      } else {
        console.error(`Manager ID is undefined for admin:`, admin);
      }
    });
  }
  onUpdateAdmin(informationResponseElement: any) {
    this.router.navigate(['update-admin', informationResponseElement.appUserId])
  }
}
