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
import { CreateAdminComponent } from './pages/create-admin/create-admin.component';
import { UpdateAdminComponent } from './pages/update-admin/update-admin.component';
import { ListScooterComponent } from './pages/Scooter/list-scooter/list-scooter.component';
import { ListCircuitsComponent } from './pages/Scooter/list-circuits/list-circuits.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { CreateScooterComponent } from './pages/Scooter/create-scooter/create-scooter.component';
import { UpdateScooterComponent } from './pages/Scooter/update-scooter/update-scooter.component';
import { ListZoneComponent } from './pages/Scooter/list-zone/list-zone.component';
import { ListContactComponent } from './pages/Contact/list-contact/list-contact.component';
import { ListTransactionComponent } from './pages/payement/list-transaction/list-transaction.component';
import { CreateFaqComponent } from './pages/FAQ/create-faq/create-faq.component';
import { UpdateFaqComponent } from './pages/FAQ/update-faq/update-faq.component';
import { ListFaqComponent } from './pages/FAQ/list-faq/list-faq.component';
import {GoogleMapsModule} from "@angular/google-maps";
import { ListVerficationComponent } from './pages/Verification/list-verfication/list-verfication.component';
import { RejectVerficationComponent } from './pages/Verification/reject-verfication/reject-verfication.component';


@NgModule({
  declarations: [
    MainComponent,
    MenuComponent,
    HeaderComponent,
    UserListComponent,
    ManagerListComponent,
    AdminListComponent,
    CreateManagerComponent,
    UpdateManagerComponent,
    CreateAdminComponent,
    UpdateAdminComponent,
    ListScooterComponent,
    ListCircuitsComponent,
    AccueilComponent,
    CreateScooterComponent,
    UpdateScooterComponent,
    ListZoneComponent,
    ListContactComponent,
    ListTransactionComponent,
    CreateFaqComponent,
    UpdateFaqComponent,
    ListFaqComponent,
    ListVerficationComponent,
    RejectVerficationComponent
  ],
  exports: [
    MenuComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    FormsModule,
    GoogleMapsModule
  ]
})
export class DashboardModule { }
