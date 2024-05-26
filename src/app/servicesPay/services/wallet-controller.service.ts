/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { createWallet } from '../fn/wallet-controller/create-wallet';
import { CreateWallet$Params } from '../fn/wallet-controller/create-wallet';
import { getAllWallets } from '../fn/wallet-controller/get-all-wallets';
import { GetAllWallets$Params } from '../fn/wallet-controller/get-all-wallets';
import { getWalletById } from '../fn/wallet-controller/get-wallet-by-id';
import { GetWalletById$Params } from '../fn/wallet-controller/get-wallet-by-id';
import { getWalletByInfoId } from '../fn/wallet-controller/get-wallet-by-info-id';
import { GetWalletByInfoId$Params } from '../fn/wallet-controller/get-wallet-by-info-id';
import { SuccessDto } from '../models/success-dto';
import { WalletDto } from '../models/wallet-dto';

@Injectable({ providedIn: 'root' })
export class WalletControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `createWallet()` */
  static readonly CreateWalletPath = '/api/wallet/createWallet/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createWallet()` instead.
   *
   * This method doesn't expect any request body.
   */
  createWallet$Response(params: CreateWallet$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createWallet(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createWallet$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  createWallet(params: CreateWallet$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createWallet$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getWalletById()` */
  static readonly GetWalletByIdPath = '/api/wallet/{walletId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getWalletById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getWalletById$Response(params: GetWalletById$Params, context?: HttpContext): Observable<StrictHttpResponse<WalletDto>> {
    return getWalletById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getWalletById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getWalletById(params: GetWalletById$Params, context?: HttpContext): Observable<WalletDto> {
    return this.getWalletById$Response(params, context).pipe(
      map((r: StrictHttpResponse<WalletDto>): WalletDto => r.body)
    );
  }

  /** Path part for operation `getWalletByInfoId()` */
  static readonly GetWalletByInfoIdPath = '/api/wallet/by-info/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getWalletByInfoId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getWalletByInfoId$Response(params: GetWalletByInfoId$Params, context?: HttpContext): Observable<StrictHttpResponse<WalletDto>> {
    return getWalletByInfoId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getWalletByInfoId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getWalletByInfoId(params: GetWalletByInfoId$Params, context?: HttpContext): Observable<WalletDto> {
    return this.getWalletByInfoId$Response(params, context).pipe(
      map((r: StrictHttpResponse<WalletDto>): WalletDto => r.body)
    );
  }

  /** Path part for operation `getAllWallets()` */
  static readonly GetAllWalletsPath = '/api/wallet/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllWallets()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllWallets$Response(params?: GetAllWallets$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<WalletDto>>> {
    return getAllWallets(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllWallets$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllWallets(params?: GetAllWallets$Params, context?: HttpContext): Observable<Array<WalletDto>> {
    return this.getAllWallets$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<WalletDto>>): Array<WalletDto> => r.body)
    );
  }

}
