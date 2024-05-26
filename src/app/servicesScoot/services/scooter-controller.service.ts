/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { createScooter } from '../fn/scooter-controller/create-scooter';
import { CreateScooter$Params } from '../fn/scooter-controller/create-scooter';
import { deleteScooter } from '../fn/scooter-controller/delete-scooter';
import { DeleteScooter$Params } from '../fn/scooter-controller/delete-scooter';
import { getAllScooters } from '../fn/scooter-controller/get-all-scooters';
import { GetAllScooters$Params } from '../fn/scooter-controller/get-all-scooters';
import { getScooterById } from '../fn/scooter-controller/get-scooter-by-id';
import { GetScooterById$Params } from '../fn/scooter-controller/get-scooter-by-id';
import { reserveScooter } from '../fn/scooter-controller/reserve-scooter';
import { ReserveScooter$Params } from '../fn/scooter-controller/reserve-scooter';
import { ringScooter } from '../fn/scooter-controller/ring-scooter';
import { RingScooter$Params } from '../fn/scooter-controller/ring-scooter';
import { scanQrCode } from '../fn/scooter-controller/scan-qr-code';
import { ScanQrCode$Params } from '../fn/scooter-controller/scan-qr-code';
import { ScooterDto } from '../models/scooter-dto';
import { SuccessDto } from '../models/success-dto';
import { updateScooter } from '../fn/scooter-controller/update-scooter';
import { UpdateScooter$Params } from '../fn/scooter-controller/update-scooter';

@Injectable({ providedIn: 'root' })
export class ScooterControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateScooter()` */
  static readonly UpdateScooterPath = '/api/scooters/update/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateScooter()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateScooter$Response(params: UpdateScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateScooter(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateScooter$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateScooter(params: UpdateScooter$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateScooter$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `scanQrCode()` */
  static readonly ScanQrCodePath = '/api/scooters/scan-qr-code/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `scanQrCode()` instead.
   *
   * This method doesn't expect any request body.
   */
  scanQrCode$Response(params: ScanQrCode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return scanQrCode(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `scanQrCode$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  scanQrCode(params: ScanQrCode$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.scanQrCode$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `ringScooter()` */
  static readonly RingScooterPath = '/api/scooters/ring/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `ringScooter()` instead.
   *
   * This method doesn't expect any request body.
   */
  ringScooter$Response(params: RingScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return ringScooter(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `ringScooter$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  ringScooter(params: RingScooter$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.ringScooter$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `reserveScooter()` */
  static readonly ReserveScooterPath = '/api/scooters/reserve/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `reserveScooter()` instead.
   *
   * This method doesn't expect any request body.
   */
  reserveScooter$Response(params: ReserveScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return reserveScooter(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `reserveScooter$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  reserveScooter(params: ReserveScooter$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.reserveScooter$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createScooter()` */
  static readonly CreateScooterPath = '/api/scooters/create/{pricePerMinute}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createScooter()` instead.
   *
   * This method doesn't expect any request body.
   */
  createScooter$Response(params: CreateScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createScooter(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createScooter$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  createScooter(params: CreateScooter$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createScooter$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getScooterById()` */
  static readonly GetScooterByIdPath = '/api/scooters/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getScooterById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getScooterById$Response(params: GetScooterById$Params, context?: HttpContext): Observable<StrictHttpResponse<ScooterDto>> {
    return getScooterById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getScooterById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getScooterById(params: GetScooterById$Params, context?: HttpContext): Observable<ScooterDto> {
    return this.getScooterById$Response(params, context).pipe(
      map((r: StrictHttpResponse<ScooterDto>): ScooterDto => r.body)
    );
  }

  /** Path part for operation `getAllScooters()` */
  static readonly GetAllScootersPath = '/api/scooters/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllScooters()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllScooters$Response(params?: GetAllScooters$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ScooterDto>>> {
    return getAllScooters(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllScooters$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllScooters(params?: GetAllScooters$Params, context?: HttpContext): Observable<Array<ScooterDto>> {
    return this.getAllScooters$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ScooterDto>>): Array<ScooterDto> => r.body)
    );
  }

  /** Path part for operation `deleteScooter()` */
  static readonly DeleteScooterPath = '/api/scooters/delete/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteScooter()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteScooter$Response(params: DeleteScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteScooter(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteScooter$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteScooter(params: DeleteScooter$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteScooter$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
