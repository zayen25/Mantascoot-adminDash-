/* tslint:disable */
/* eslint-disable */
import { WalletDto } from '../models/wallet-dto';
export interface TransactionDto {
  amount?: number;
  creationDate?: string;
  etransactionType?: 'WITHDRAW' | 'DEPOSIT';
  transactionId?: number;
  wallet?: WalletDto;
}
