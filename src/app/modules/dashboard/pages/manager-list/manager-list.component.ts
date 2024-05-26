import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AppUserDto } from '../../../../services/models/app-user-dto';
import { AppUserControllerService } from '../../../../services/services/app-user-controller.service';
import { Router } from '@angular/router';
import { TokenService } from "../../../../services/token/token.service";
import { InformationControllerService } from "../../../../servicesInfo/services/information-controller.service";
import { GetInformationByAppUserId$Params } from "../../../../servicesInfo/fn/information-controller/get-information-by-app-user-id";
import { InformationDto } from "../../../../servicesInfo/models/information-dto";

@Component({
  selector: 'app-manager-list',
  templateUrl: './manager-list.component.html',
  styleUrls: ['./manager-list.component.scss']
})
export class ManagerListComponent implements OnInit {

  managerResponse: Array<AppUserDto> = [];
  informationResponse: { [key: number]: InformationDto } = {};
  constructor(
    private userService: AppUserControllerService,
    private infomanager: InformationControllerService,
    private router: Router,
    private tokenService: TokenService
  ) { }

  ngOnInit(): void {
    this.findAllManagers();
  }

  private findAllManagers() {
    this.userService.getAllManagers().subscribe({
      next: (managers) => {
        this.managerResponse = managers;
        this.findInformationByAppUserId();
      },
      error: (err) => {
        console.error('Error fetching managers:', err);
      }
    });
  }

  private findInformationByAppUserId() {
    this.managerResponse.forEach(manager => {
      if (manager.appUserId !== undefined) {
        const params: GetInformationByAppUserId$Params = {
          appUserId: manager.appUserId,
          Authorization: this.tokenService.token
        };
        this.infomanager.getInformationByAppUserId(params).subscribe({
          next: (info) => {
            if (manager.appUserId !== undefined) {
              this.informationResponse[manager.appUserId] = info;
            }
          },
          error: (err) => {
            console.error(`Error fetching information for manager ID ${manager.appUserId}:`, err);
          }
        });
      } else {
        console.error(`Manager ID is undefined for manager:`, manager);
      }
    });
  }

  @Output() private updatemanager: EventEmitter<InformationDto> = new EventEmitter<InformationDto>();
  @Output() private deletemanager: EventEmitter<AppUserDto> = new EventEmitter<AppUserDto>();
  @Output() supressionResult = new EventEmitter();

  onDeleteManager(managerId: number | undefined) {
    if (managerId === undefined) {
      console.error('Manager ID is undefined');
      return;
    }
    const params = {
      userID: managerId,
      Authorization: this.tokenService.token // Assuming tokenService.token gives you the token
    };
    this.userService.deleteUser(params).subscribe({
      next: (response) => {
        this.managerResponse = this.managerResponse.filter(manager => manager.appUserId !== managerId);
        this.supressionResult.emit(true);
      },
      error: (err) => {
        console.error('Error deleting manager:', err);
        this.supressionResult.emit(false);
      }
    });
  }

  onUpdateManager(informationResponseElement: any) {
     this.router.navigate(['update-manager', informationResponseElement.appUserId])
  }
}
