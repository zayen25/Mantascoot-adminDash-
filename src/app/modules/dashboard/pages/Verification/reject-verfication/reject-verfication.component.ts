import { Component } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {VerificationDto} from "../../../../../servicesInfo/models/verification-dto";
import {VerificationControllerService} from "../../../../../servicesInfo/services/verification-controller.service";
import {RejectVerification$Params} from "../../../../../servicesInfo/fn/verification-controller/reject-verification";

@Component({
  selector: 'app-reject-verfication',
  templateUrl: './reject-verfication.component.html',
  styleUrls: ['./reject-verfication.component.scss']
})
export class RejectVerficationComponent {
  verificationRequest: VerificationDto = { rejectionMessage: '' };
  errorMsg: string[] = [];

  constructor(
    private verificationservice: VerificationControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  saverejection() {
    const verificationId = this.activatedRoute.snapshot.params['verificationId'];

    // Check if rejectionMessage is present in the verificationRequest
    const rejectionMessage: string | undefined = this.verificationRequest.rejectionMessage;

    if (!rejectionMessage) {
      console.error('Rejection message is required');
      return;
    }

    const params: RejectVerification$Params = {
      verificationId: verificationId,
      body: rejectionMessage
    };

    this.verificationservice.rejectVerification(params).subscribe({
      next: () => {
        this.router.navigate(['/list-verification']);
      },
      error: (err) => {
        switch (err.status) {
          case 404:
            this.errorMsg = ['verification non trouvé'];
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
