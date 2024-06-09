import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Router} from "@angular/router";
import {FaqDto} from "../../../../../servicesInfo/models/faq-dto";
import {FaqControllerService} from "../../../../../servicesInfo/services/faq-controller.service";

@Component({
  selector: 'app-list-faq',
  templateUrl: './list-faq.component.html',
  styleUrls: ['./list-faq.component.scss']
})
export class ListFaqComponent implements OnInit {
  faqResponse: Array<FaqDto> = [];

  constructor(
    private faqService: FaqControllerService,
    private router: Router,
    //private tokenService: TokenService
  ) {
  }

  ngOnInit(): void {
    this.findAllfaq();
  }

  private findAllfaq() {
    this.faqService.getAllFaQs().subscribe({
      next: (faqs) => {
        this.faqResponse = faqs;
      },
      error: (err) => {
        console.error('Error fetching faq:', err);
      }
    });
  }


  updatefaq(faqId: number | undefined) {
    this.router.navigate(['update-faq', faqId])
  }

  @Output() supressionResult = new EventEmitter();

  deletefaq(faqId: number | undefined) {
    if (faqId === undefined) {
      console.error('faq ID is undefined');
      return;
    }
    this.faqService.deleteFaq({'faqID': faqId}).subscribe({
      next: (response) => {
        this.faqResponse = this.faqResponse.filter(faq => faq.faqId !== faqId);
        this.supressionResult.emit(true);
      },
      error: (err) => {
        console.error('Error deleting manager:', err);
        this.supressionResult.emit(false);
      }
    });
  }
}

