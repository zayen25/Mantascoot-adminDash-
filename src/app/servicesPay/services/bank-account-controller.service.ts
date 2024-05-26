/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { BankAccountDto } from '../models/bank-account-dto';
import { createBankAccount } from '../fn/bank-account-controller/create-bank-account';
import { CreateBankAccount$Params } from '../fn/bank-account-controller/create-bank-account';
import { deleteBankAccount } from '../fn/bank-account-controller/delete-bank-account';
import { DeleteBankAccount$Params } from '../fn/bank-account-controller/delete-bank-account';
import { getAllBankAccounts } from '../fn/bank-account-controller/get-all-bank-accounts';
import { GetAllBankAccounts$Params } from '../fn/bank-account-controller/get-all-bank-accounts';
import { getBankAccountById } from '../fn/bank-account-controller/get-bank-account-by-id';
import { GetBankAccountById$Params } from '../fn/bank-account-controller/get-bank-account-by-id';
import { getBankAccountByInfoId } from '../fn/bank-account-controller/get-bank-account-by-info-id';
import { GetBankAccountByInfoId$Params } from '../fn/bank-account-controller/get-bank-account-by-info-id';
import { SuccessDto } from '../models/success-dto';
import { updateBankAccount } from '../fn/bank-account-controller/update-bank-account';
import { UpdateBankAccount$Params } from '../fn/bank-account-controller/update-bank-account';

@Injectable({ providedIn: 'root' })
export class BankAccountControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateBankAccount()` */
  static readonly UpdateBankAccountPath = '/api/bank-account/update/{bankAccountID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateBankAccount()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateBankAccount$Response(params: UpdateBankAccount$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateBankAccount(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateBankAccount$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateBankAccount(params: UpdateBankAccount$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateBankAccount$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createBankAccount()` */
  static readonly CreateBankAccountPath = '/api/bank-account/create/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createBankAccount()` instead.
   *
   * This method doesn't expect any request body.
   */
  createBankAccount$Response(params: CreateBankAccount$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createBankAccount(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createBankAccount$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  createBankAccount(params: CreateBankAccount$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createBankAccount$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getBankAccountById()` */
  static readonly GetBankAccountByIdPath = '/api/bank-account/{bankAccountID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getBankAccountById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getBankAccountById$Response(params: GetBankAccountById$Params, context?: HttpContext): Observable<StrictHttpResponse<BankAccountDto>> {
    return getBankAccountById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getBankAccountById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getBankAccountById(params: GetBankAccountById$Params, context?: HttpContext): Observable<BankAccountDto> {
    return this.getBankAccountById$Response(params, context).pipe(
      map((r: StrictHttpResponse<BankAccountDto>): BankAccountDto => r.body)
    );
  }

  /** Path part for operation `getBankAccountByInfoId()` */
  static readonly GetBankAccountByInfoIdPath = '/api/bank-account/by-info/{infoID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getBankAccountByInfoId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getBankAccountByInfoId$Response(params: GetBankAccountByInfoId$Params, context?: HttpContext): Observable<StrictHttpResponse<BankAccountDto>> {
    return getBankAccountByInfoId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getBankAccountByInfoId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getBankAccountByInfoId(params: GetBankAccountByInfoId$Params, context?: HttpContext): Observable<BankAccountDto> {
    return this.getBankAccountByInfoId$Response(params, context).pipe(
      map((r: StrictHttpResponse<BankAccountDto>): BankAccountDto => r.body)
    );
  }

  /** Path part for operation `getAllBankAccounts()` */
  static readonly GetAllBankAccountsPath = '/api/bank-account/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllBankAccounts()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllBankAccounts$Response(params?: GetAllBankAccounts$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<BankAccountDto>>> {
    return getAllBankAccounts(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllBankAccounts$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllBankAccounts(params?: GetAllBankAccounts$Params, context?: HttpContext): Observable<Array<BankAccountDto>> {
    return this.getAllBankAccounts$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<BankAccountDto>>): Array<BankAccountDto> => r.body)
    );
  }

  /** Path part for operation `deleteBankAccount()` */
  static readonly DeleteBankAccountPath = '/api/bank-account/delete/{bankAccountID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteBankAccount()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteBankAccount$Response(params: DeleteBankAccount$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteBankAccount(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteBankAccount$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteBankAccount(params: DeleteBankAccount$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteBankAccount$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
