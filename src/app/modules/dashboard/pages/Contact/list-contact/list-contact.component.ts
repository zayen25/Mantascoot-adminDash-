import {Component, OnInit} from '@angular/core';
import {ContactDto} from "../../../../../servicesInfo/models/contact-dto";
import {ContactControllerService} from "../../../../../servicesInfo/services/contact-controller.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-list-contact',
  templateUrl: './list-contact.component.html',
  styleUrls: ['./list-contact.component.scss']
})
export class ListContactComponent implements OnInit {
  contactResponse: Array<ContactDto> = [];

  constructor(
    private contactService: ContactControllerService,
    private router: Router,
  ) {
  }

  ngOnInit(): void {
    this.findAllContacts();
  }

  private findAllContacts() {
    this.contactService.getAllContacts().subscribe({
      next: (contacts) => {
        this.contactResponse = contacts;
      },
      error: (err) => {
        console.error('Error fetching contact:', err);
      }
    });
  }
}
