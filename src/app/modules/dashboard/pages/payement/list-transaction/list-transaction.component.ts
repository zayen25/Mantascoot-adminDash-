import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {TransactionDto} from "../../../../../servicesPay/models/transaction-dto";
import {TransactionControllerService} from "../../../../../servicesPay/services/transaction-controller.service";

@Component({
  selector: 'app-list-transaction',
  templateUrl: './list-transaction.component.html',
  styleUrls: ['./list-transaction.component.scss']
})
export class ListTransactionComponent implements OnInit{
  transactionResponse: Array<TransactionDto> = [];

  constructor(
    private transactionService: TransactionControllerService,
    private router: Router,
  ) {
  }

  ngOnInit(): void {
    this.findAllTransactions();
  }

  private findAllTransactions() {
    this.transactionService.getAllTransactions().subscribe({
      next: (transactions) => {
        this.transactionResponse = transactions;
      },
      error: (err) => {
        console.error('Error fetching transaction:', err);
      }
    });
  }
}
