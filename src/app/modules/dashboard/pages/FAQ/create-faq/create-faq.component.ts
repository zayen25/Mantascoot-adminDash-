import { Component } from '@angular/core';
import {Router} from "@angular/router";
import {FaqDto} from "../../../../../servicesInfo/models/faq-dto";
import {FaqControllerService} from "../../../../../servicesInfo/services/faq-controller.service";

@Component({
  selector: 'app-create-faq',
  templateUrl: './create-faq.component.html',
  styleUrls: ['./create-faq.component.scss']
})
export class CreateFaqComponent {

  faqRequest: FaqDto = { question: '', answer: '' };
  errorMsg: string[] = [];

  constructor(
    private faqservice: FaqControllerService,
    private router: Router,
  ) { }

  savefaq() {
    this.faqservice.createFaq({
      body: this.faqRequest
    }).subscribe({
      next: () => {
        this.router.navigate(['/list-faq']);
      },
      error: (err) => {
        switch (err.status) {
          case 404:
            this.errorMsg = ['faq non trouvé'];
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
