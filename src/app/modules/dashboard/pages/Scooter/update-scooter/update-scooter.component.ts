import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ScooterDto} from "../../../../../servicesScoot/models/scooter-dto";
import {ScooterControllerService} from "../../../../../servicesScoot/services/scooter-controller.service";

@Component({
  selector: 'app-update-scooter',
  templateUrl: './update-scooter.component.html',
  styleUrls: ['./update-scooter.component.scss']
})
export class UpdateScooterComponent implements OnInit {
  scooterRequest: ScooterDto = {maxSpeed: 0, escooterStatus: 'AVAILABLE', pricePerMinute: 0};
  errorMsg: string[] = [];

  constructor(
    private scooterservice: ScooterControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
  }

  ngOnInit(): void {
    const scooterId = this.activatedRoute.snapshot.params['scooterId'];
    if (scooterId) {
      this.scooterservice.getScooterById( {
        'scooterID': scooterId
      }).subscribe({
        next: (scooter) => {
          this.scooterRequest = {
            scooterId: scooter.scooterId,
            maxSpeed: scooter.maxSpeed,
            escooterStatus: scooter.escooterStatus,
            pricePerMinute: scooter.pricePerMinute,
            qrCode: scooter.qrCode
          }
        }
      });
    }
  }

  saveScooter() {
    const scooterId = this.activatedRoute.snapshot.params['scooterId'];
    this.scooterservice.updateScooter({
      'scooterID': scooterId,
      body: this.scooterRequest
    }).subscribe({
      next: () => {
        this.router.navigate(['/scooter']);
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
