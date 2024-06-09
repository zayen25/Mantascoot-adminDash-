import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {FaqDto} from "../../../../../servicesInfo/models/faq-dto";
import {FaqControllerService} from "../../../../../servicesInfo/services/faq-controller.service";

@Component({
  selector: 'app-update-faq',
  templateUrl: './update-faq.component.html',
  styleUrls: ['./update-faq.component.scss']
})
export class UpdateFaqComponent implements OnInit {
  faqRequest: FaqDto = {question: '', answer: ''};
  errorMsg: string[] = [];

  constructor(
    private faqservice: FaqControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
  }

  ngOnInit(): void {
    const faqId = this.activatedRoute.snapshot.params['faqId'];
    if (faqId) {
      this.faqservice.getFaqById( {
        'faqID': faqId
      }).subscribe({
        next: (faq) => {
          this.faqRequest = {
            faqId: faq.faqId,
            question: faq.question,
            answer: faq.answer
          }
        }
      });
    }
  }

  savefaq() {
    const faqId = this.activatedRoute.snapshot.params['faqId'];
    this.faqservice.updateFaq({
      'faqID': faqId,
      body: this.faqRequest
    }).subscribe({
      next: () => {
        this.router.navigate(['/list-faq']);
      },
      error: (err) => {
        switch (err.status) {
          case 404:
            this.errorMsg = ['Faq non trouvé'];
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
