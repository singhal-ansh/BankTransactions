import { Component, OnInit } from '@angular/core';

import { Transaction, txns } from '../bank';

@Component({
  selector: 'app-record-table',
  templateUrl: './record-table.component.html',
  styleUrls: ['./record-table.component.css']
})
export class RecordTableComponent implements OnInit {
  transactions: Transaction[] = [];
  selectedDate = '';

  ngOnInit(): void {
    this.getTransactions();
  }

  getTransactions(): void {
    this.transactions = [...txns];
  }

  filterTransactions(): void {
    if (!this.selectedDate) {
      return;
    }

    this.transactions = txns.filter(transaction => transaction.date === this.selectedDate);
  }

  sortByAmount(): void {
    this.transactions = [...this.transactions].sort((first, second) => first.amount - second.amount);
  }
  resetFilters(): void {
    this.selectedDate = '';
    this.transactions = [...txns];
  }

}
