import { Component } from '@angular/core';
import { Router } from "@angular/router";
import { ScooterControllerService } from "../../../../../servicesScoot/services/scooter-controller.service";
import { ScooterDto } from "../../../../../servicesScoot/models/scooter-dto";

@Component({
  selector: 'app-create-scooter',
  templateUrl: './create-scooter.component.html',
  styleUrls: ['./create-scooter.component.scss']
})
export class CreateScooterComponent {
  scooterRequest: ScooterDto = { pricePerMinute: 0 };
  errorMsg: string[] = [];

  constructor(
    private scooterservice: ScooterControllerService,
    private router: Router,
  ) { }

  savescooter() {
    // Ensure pricePerMinute is a number
    const pricePerMinute: number = this.scooterRequest.pricePerMinute ?? 0;

    this.scooterservice.createScooter({
      pricePerMinute: pricePerMinute
    }).subscribe({
      next: () => {
        this.router.navigate(['/scooter']);
      },
      error: (err) => {
        switch (err.status) {
          case 404:
            this.errorMsg = ['Scooter non trouvé'];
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
