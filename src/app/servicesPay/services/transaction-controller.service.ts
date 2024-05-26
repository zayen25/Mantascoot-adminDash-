/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { createDeposit } from '../fn/transaction-controller/create-deposit';
import { CreateDeposit$Params } from '../fn/transaction-controller/create-deposit';
import { createWithdraw } from '../fn/transaction-controller/create-withdraw';
import { CreateWithdraw$Params } from '../fn/transaction-controller/create-withdraw';
import { getAllTransactions } from '../fn/transaction-controller/get-all-transactions';
import { GetAllTransactions$Params } from '../fn/transaction-controller/get-all-transactions';
import { getTransactionById } from '../fn/transaction-controller/get-transaction-by-id';
import { GetTransactionById$Params } from '../fn/transaction-controller/get-transaction-by-id';
import { getTransactionsByInformationId } from '../fn/transaction-controller/get-transactions-by-information-id';
import { GetTransactionsByInformationId$Params } from '../fn/transaction-controller/get-transactions-by-information-id';
import { SuccessDto } from '../models/success-dto';
import { TransactionDto } from '../models/transaction-dto';

@Injectable({ providedIn: 'root' })
export class TransactionControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `createWithdraw()` */
  static readonly CreateWithdrawPath = '/api/transaction/createWithdraw/{amount}/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createWithdraw()` instead.
   *
   * This method doesn't expect any request body.
   */
  createWithdraw$Response(params: CreateWithdraw$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createWithdraw(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createWithdraw$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  createWithdraw(params: CreateWithdraw$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createWithdraw$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createDeposit()` */
  static readonly CreateDepositPath = '/api/transaction/createDeposit';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createDeposit()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createDeposit$Response(params: CreateDeposit$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createDeposit(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createDeposit$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createDeposit(params: CreateDeposit$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createDeposit$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getTransactionById()` */
  static readonly GetTransactionByIdPath = '/api/transaction/{transactionId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getTransactionById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getTransactionById$Response(params: GetTransactionById$Params, context?: HttpContext): Observable<StrictHttpResponse<TransactionDto>> {
    return getTransactionById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getTransactionById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getTransactionById(params: GetTransactionById$Params, context?: HttpContext): Observable<TransactionDto> {
    return this.getTransactionById$Response(params, context).pipe(
      map((r: StrictHttpResponse<TransactionDto>): TransactionDto => r.body)
    );
  }

  /** Path part for operation `getTransactionsByInformationId()` */
  static readonly GetTransactionsByInformationIdPath = '/api/transaction/by-wallet/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getTransactionsByInformationId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getTransactionsByInformationId$Response(params: GetTransactionsByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<TransactionDto>>> {
    return getTransactionsByInformationId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getTransactionsByInformationId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getTransactionsByInformationId(params: GetTransactionsByInformationId$Params, context?: HttpContext): Observable<Array<TransactionDto>> {
    return this.getTransactionsByInformationId$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<TransactionDto>>): Array<TransactionDto> => r.body)
    );
  }

  /** Path part for operation `getAllTransactions()` */
  static readonly GetAllTransactionsPath = '/api/transaction/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllTransactions()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllTransactions$Response(params?: GetAllTransactions$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<TransactionDto>>> {
    return getAllTransactions(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllTransactions$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllTransactions(params?: GetAllTransactions$Params, context?: HttpContext): Observable<Array<TransactionDto>> {
    return this.getAllTransactions$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<TransactionDto>>): Array<TransactionDto> => r.body)
    );
  }

}
