import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { VerificationDto } from '../../../../../servicesInfo/models/verification-dto';
import { VerificationControllerService } from '../../../../../servicesInfo/services/verification-controller.service';
import { SuccessDto } from '../../../../../services/models/success-dto';
import { AcceptVerification$Params } from '../../../../../servicesInfo/fn/verification-controller/accept-verification';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-list-verfication',
  templateUrl: './list-verfication.component.html',
  styleUrls: ['./list-verfication.component.scss']
})
export class ListVerficationComponent implements OnInit {
  verificationResponse: Array<VerificationDto> = [];
  currentImageUrl: string | null = null;

  constructor(
    private verificationService: VerificationControllerService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.findAllverification();
  }

  private findAllverification() {
    this.verificationService.getAllVerifications().subscribe({
      next: (verifications) => {
        this.verificationResponse = verifications;
      },
      error: (err) => {
        console.error('Error fetching verification:', err);
      }
    });
  }

  approved(verificationId: number | undefined) {
    if (verificationId === undefined) {
      console.error('Verification ID is undefined');
      return;
    }

    const params: AcceptVerification$Params = { verificationId }; // Create params object
    this.verificationService.acceptVerification(params).subscribe({
      next: (successDto: SuccessDto) => {
        console.log('Verification approved successfully:', successDto);
        // Update the status of the approved verification
        const verifiedIndex = this.verificationResponse.findIndex(v => v.verificationId === verificationId);
        if (verifiedIndex !== -1) {
          this.verificationResponse[verifiedIndex].status = 'APPROVED';
        }
        this.findAllverification();
      },
      error: (err) => {
        console.error('Error approving verification:', err);
      }
    });
  }

  rejected(verificationId: number | undefined) {
    this.router.navigate(['reject-verification', verificationId]);
  }

  openModal(imageUrl: string | undefined): void {
    if (imageUrl) {
      this.currentImageUrl = imageUrl;
      const modalElement = document.getElementById('imageModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement, {
          keyboard: false
        });
        modal.show();
      } else {
        console.error('Modal element not found');
      }
    } else {
      console.error('Image URL is undefined');
    }
  }
}
