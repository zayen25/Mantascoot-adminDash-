import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { MainComponent } from './pages/main/main.component';
import { MenuComponent } from './components/menu/menu.component';
import { HeaderComponent } from './components/header/header.component';
import { UserListComponent } from './pages/user-list/user-list.component';
import { ManagerListComponent } from './pages/manager-list/manager-list.component';
import { AdminListComponent } from './pages/admin-list/admin-list.component';
import {FormsModule} from "@angular/forms";
import { CreateManagerComponent } from './pages/create-manager/create-manager.component';
import { UpdateManagerComponent } from './pages/update-manager/update-manager.component';


@NgModule({
  declarations: [
    MainComponent,
    MenuComponent,
    HeaderComponent,
    UserListComponent,
    ManagerListComponent,
    AdminListComponent,
    CreateManagerComponent,
    UpdateManagerComponent
  ],
  exports: [
    MenuComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    FormsModule
  ]
})
export class DashboardModule { }
