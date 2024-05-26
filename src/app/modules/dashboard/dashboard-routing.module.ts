import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {MainComponent} from "./pages/main/main.component";
import {UserListComponent} from "./pages/user-list/user-list.component";
import {ManagerListComponent} from "./pages/manager-list/manager-list.component";
import {AdminListComponent} from "./pages/admin-list/admin-list.component";
import {CreateManagerComponent} from "./pages/create-manager/create-manager.component";
import {authGuard} from "../../services/guard/auth.guard";
import {UpdateManagerComponent} from "./pages/update-manager/update-manager.component";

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
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
