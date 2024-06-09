import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MainComponent} from "./pages/main/main.component";
import {UserListComponent} from "./pages/user-list/user-list.component";
import {ManagerListComponent} from "./pages/manager-list/manager-list.component";
import {AdminListComponent} from "./pages/admin-list/admin-list.component";
import {CreateManagerComponent} from "./pages/create-manager/create-manager.component";
import {authGuard} from "../../services/guard/auth.guard";
import {UpdateManagerComponent} from "./pages/update-manager/update-manager.component";
import {CreateAdminComponent} from "./pages/create-admin/create-admin.component";
import {UpdateAdminComponent} from "./pages/update-admin/update-admin.component";
import {ListScooterComponent} from "./pages/Scooter/list-scooter/list-scooter.component";
import {ListCircuitsComponent} from "./pages/Scooter/list-circuits/list-circuits.component";
import {AccueilComponent} from "./pages/accueil/accueil.component";
import {CreateScooterComponent} from "./pages/Scooter/create-scooter/create-scooter.component";
import {UpdateScooterComponent} from "./pages/Scooter/update-scooter/update-scooter.component";
import {ListZoneComponent} from "./pages/Scooter/list-zone/list-zone.component";
import {ListContactComponent} from "./pages/Contact/list-contact/list-contact.component";
import {ListTransactionComponent} from "./pages/payement/list-transaction/list-transaction.component";
import {ListFaqComponent} from "./pages/FAQ/list-faq/list-faq.component";
import {CreateFaqComponent} from "./pages/FAQ/create-faq/create-faq.component";
import {UpdateFaqComponent} from "./pages/FAQ/update-faq/update-faq.component";
import {ListVerficationComponent} from "./pages/Verification/list-verfication/list-verfication.component";
import {RejectVerficationComponent} from "./pages/Verification/reject-verfication/reject-verfication.component";

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    canActivate: [authGuard],
    children:[
      {
        path: 'client',
        component: UserListComponent,
        canActivate: [authGuard]
      },
      {
        path: 'manager',
        component: ManagerListComponent,
        canActivate: [authGuard]
      },
      {
        path: 'admin',
        component: AdminListComponent,
        canActivate: [authGuard]
      },
      {
        path: 'create-manager',
        component: CreateManagerComponent,
        canActivate: [authGuard]
      },
      {
        path: 'update-manager/:userId',
        component: UpdateManagerComponent,
        canActivate: [authGuard]
      },
      {
        path: 'create-admin',
        component: CreateAdminComponent,
        canActivate: [authGuard]
      },
      {
        path: 'update-admin/:userId',
        component: UpdateAdminComponent,
        canActivate: [authGuard]
      },
      {
        path: 'scooter',
        component: ListScooterComponent,
        canActivate: [authGuard]
      },
      {
        path: 'circuit',
        component: ListCircuitsComponent,
        canActivate: [authGuard]
      },
      {
        path: 'accueil',
        component: AccueilComponent,
        canActivate: [authGuard]
      },
      {
        path: 'create-scooter',
        component: CreateScooterComponent,
        canActivate: [authGuard]
      },
      {
        path: 'update-scooter/:scooterId',
        component: UpdateScooterComponent,
        canActivate: [authGuard]
      },
      {
        path: 'zone',
        component: ListZoneComponent,
        canActivate: [authGuard]
      },
      {
        path: 'contact',
        component: ListContactComponent,
        canActivate: [authGuard]
      },
      {
        path: 'list-transaction',
        component: ListTransactionComponent,
        canActivate: [authGuard]
      },
      {
        path: 'list-faq',
        component: ListFaqComponent,
        canActivate: [authGuard]
      },
      {
        path: 'create-faq',
        component: CreateFaqComponent,
        canActivate: [authGuard]
      },
      {
        path: 'update-faq/:faqId',
        component: UpdateFaqComponent,
        canActivate: [authGuard]
      },
      {
        path: 'list-verification',
        component: ListVerficationComponent,
        canActivate: [authGuard]
      },
      {
        path: 'reject-verification/:verificationId',
        component: RejectVerficationComponent,
        canActivate: [authGuard]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
