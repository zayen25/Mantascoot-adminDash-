import {Component, OnInit} from '@angular/core';
import {AppUserDto} from "../../../../services/models/app-user-dto";
import {AppUserControllerService} from "../../../../services/services/app-user-controller.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.scss']
})
export class AdminListComponent implements OnInit{

  adminResponse: Array<AppUserDto> = [];
  constructor(
    private userService: AppUserControllerService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.findAllAdmins();
  }

  private findAllAdmins() {
    this.userService.getAllAdmins().subscribe({
      next:(admins)=>{
        this.adminResponse = admins;
      }
    });
  }
}
