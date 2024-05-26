/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { endRide } from '../fn/ride-controller/end-ride';
import { EndRide$Params } from '../fn/ride-controller/end-ride';
import { getAllRides } from '../fn/ride-controller/get-all-rides';
import { GetAllRides$Params } from '../fn/ride-controller/get-all-rides';
import { getAllRides1 } from '../fn/ride-controller/get-all-rides-1';
import { GetAllRides1$Params } from '../fn/ride-controller/get-all-rides-1';
import { getRideById } from '../fn/ride-controller/get-ride-by-id';
import { GetRideById$Params } from '../fn/ride-controller/get-ride-by-id';
import { getRidesByScooterId } from '../fn/ride-controller/get-rides-by-scooter-id';
import { GetRidesByScooterId$Params } from '../fn/ride-controller/get-rides-by-scooter-id';
import { isUserInRide } from '../fn/ride-controller/is-user-in-ride';
import { IsUserInRide$Params } from '../fn/ride-controller/is-user-in-ride';
import { RideDto } from '../models/ride-dto';
import { startRide } from '../fn/ride-controller/start-ride';
import { StartRide$Params } from '../fn/ride-controller/start-ride';
import { SuccessDto } from '../models/success-dto';

@Injectable({ providedIn: 'root' })
export class RideControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `startRide()` */
  static readonly StartRidePath = '/api/ride/start/{infoID}/{qrCode}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `startRide()` instead.
   *
   * This method doesn't expect any request body.
   */
  startRide$Response(params: StartRide$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return startRide(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `startRide$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  startRide(params: StartRide$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.startRide$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `endRide()` */
  static readonly EndRidePath = '/api/ride/end/{infoID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `endRide()` instead.
   *
   * This method doesn't expect any request body.
   */
  endRide$Response(params: EndRide$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return endRide(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `endRide$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  endRide(params: EndRide$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.endRide$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getRideById()` */
  static readonly GetRideByIdPath = '/api/ride/{rideID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getRideById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getRideById$Response(params: GetRideById$Params, context?: HttpContext): Observable<StrictHttpResponse<RideDto>> {
    return getRideById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getRideById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getRideById(params: GetRideById$Params, context?: HttpContext): Observable<RideDto> {
    return this.getRideById$Response(params, context).pipe(
      map((r: StrictHttpResponse<RideDto>): RideDto => r.body)
    );
  }

  /** Path part for operation `isUserInRide()` */
  static readonly IsUserInRidePath = '/api/ride/userInRide/{infoID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `isUserInRide()` instead.
   *
   * This method doesn't expect any request body.
   */
  isUserInRide$Response(params: IsUserInRide$Params, context?: HttpContext): Observable<StrictHttpResponse<boolean>> {
    return isUserInRide(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `isUserInRide$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  isUserInRide(params: IsUserInRide$Params, context?: HttpContext): Observable<boolean> {
    return this.isUserInRide$Response(params, context).pipe(
      map((r: StrictHttpResponse<boolean>): boolean => r.body)
    );
  }

  /** Path part for operation `getRidesByScooterId()` */
  static readonly GetRidesByScooterIdPath = '/api/ride/scooter/{scooterID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getRidesByScooterId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getRidesByScooterId$Response(params: GetRidesByScooterId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<RideDto>>> {
    return getRidesByScooterId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getRidesByScooterId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getRidesByScooterId(params: GetRidesByScooterId$Params, context?: HttpContext): Observable<Array<RideDto>> {
    return this.getRidesByScooterId$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<RideDto>>): Array<RideDto> => r.body)
    );
  }

  /** Path part for operation `getAllRides()` */
  static readonly GetAllRidesPath = '/api/ride/appUser/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllRides()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllRides$Response(params: GetAllRides$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<RideDto>>> {
    return getAllRides(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllRides$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllRides(params: GetAllRides$Params, context?: HttpContext): Observable<Array<RideDto>> {
    return this.getAllRides$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<RideDto>>): Array<RideDto> => r.body)
    );
  }

  /** Path part for operation `getAllRides1()` */
  static readonly GetAllRides1Path = '/api/ride/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllRides1()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllRides1$Response(params?: GetAllRides1$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<RideDto>>> {
    return getAllRides1(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllRides1$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllRides1(params?: GetAllRides1$Params, context?: HttpContext): Observable<Array<RideDto>> {
    return this.getAllRides1$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<RideDto>>): Array<RideDto> => r.body)
    );
  }

}
