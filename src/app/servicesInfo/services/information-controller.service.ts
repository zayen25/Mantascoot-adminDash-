/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { createInfo } from '../fn/information-controller/create-info';
import { CreateInfo$Params } from '../fn/information-controller/create-info';
import { deleteInformation } from '../fn/information-controller/delete-information';
import { DeleteInformation$Params } from '../fn/information-controller/delete-information';
import { deleteInformationByAppUserId } from '../fn/information-controller/delete-information-by-app-user-id';
import { DeleteInformationByAppUserId$Params } from '../fn/information-controller/delete-information-by-app-user-id';
import { getAllInformation } from '../fn/information-controller/get-all-information';
import { GetAllInformation$Params } from '../fn/information-controller/get-all-information';
import { getInformationByAppUserId } from '../fn/information-controller/get-information-by-app-user-id';
import { GetInformationByAppUserId$Params } from '../fn/information-controller/get-information-by-app-user-id';
import { getInformationByPhoneNumber } from '../fn/information-controller/get-information-by-phone-number';
import { GetInformationByPhoneNumber$Params } from '../fn/information-controller/get-information-by-phone-number';
import { Information } from '../models/information';
import { InformationDto } from '../models/information-dto';
import { SuccessDto } from '../models/success-dto';
import { updateInformationByAppUserId } from '../fn/information-controller/update-information-by-app-user-id';
import { UpdateInformationByAppUserId$Params } from '../fn/information-controller/update-information-by-app-user-id';
import { updateInformationInRideStatus } from '../fn/information-controller/update-information-in-ride-status';
import { UpdateInformationInRideStatus$Params } from '../fn/information-controller/update-information-in-ride-status';

@Injectable({ providedIn: 'root' })
export class InformationControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateInformationInRideStatus()` */
  static readonly UpdateInformationInRideStatusPath = '/api/information/updateInRideStatus/{infoID}/{inRide}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateInformationInRideStatus()` instead.
   *
   * This method doesn't expect any request body.
   */
  updateInformationInRideStatus$Response(params: UpdateInformationInRideStatus$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateInformationInRideStatus(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateInformationInRideStatus$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  updateInformationInRideStatus(params: UpdateInformationInRideStatus$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateInformationInRideStatus$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `updateInformationByAppUserId()` */
  static readonly UpdateInformationByAppUserIdPath = '/api/information/updateByAppUserId/{appUserId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateInformationByAppUserId()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateInformationByAppUserId$Response(params: UpdateInformationByAppUserId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateInformationByAppUserId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateInformationByAppUserId$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateInformationByAppUserId(params: UpdateInformationByAppUserId$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateInformationByAppUserId$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createInfo()` */
  static readonly CreateInfoPath = '/api/information/create/{userID}/{firstName}/{lastName}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createInfo()` instead.
   *
   * This method doesn't expect any request body.
   */
  createInfo$Response(params: CreateInfo$Params, context?: HttpContext): Observable<StrictHttpResponse<Information>> {
    return createInfo(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createInfo$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  createInfo(params: CreateInfo$Params, context?: HttpContext): Observable<Information> {
    return this.createInfo$Response(params, context).pipe(
      map((r: StrictHttpResponse<Information>): Information => r.body)
    );
  }

  /** Path part for operation `getInformationByPhoneNumber()` */
  static readonly GetInformationByPhoneNumberPath = '/api/information/getByPhone/{phone}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getInformationByPhoneNumber()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInformationByPhoneNumber$Response(params: GetInformationByPhoneNumber$Params, context?: HttpContext): Observable<StrictHttpResponse<InformationDto>> {
    return getInformationByPhoneNumber(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getInformationByPhoneNumber$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInformationByPhoneNumber(params: GetInformationByPhoneNumber$Params, context?: HttpContext): Observable<InformationDto> {
    return this.getInformationByPhoneNumber$Response(params, context).pipe(
      map((r: StrictHttpResponse<InformationDto>): InformationDto => r.body)
    );
  }

  /** Path part for operation `getInformationByAppUserId()` */
  static readonly GetInformationByAppUserIdPath = '/api/information/getByAppUserId/{appUserId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getInformationByAppUserId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInformationByAppUserId$Response(params: GetInformationByAppUserId$Params, context?: HttpContext): Observable<StrictHttpResponse<InformationDto>> {
    return getInformationByAppUserId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getInformationByAppUserId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInformationByAppUserId(params: GetInformationByAppUserId$Params, context?: HttpContext): Observable<InformationDto> {
    return this.getInformationByAppUserId$Response(params, context).pipe(
      map((r: StrictHttpResponse<InformationDto>): InformationDto => r.body)
    );
  }

  /** Path part for operation `getAllInformation()` */
  static readonly GetAllInformationPath = '/api/information/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllInformation()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllInformation$Response(params?: GetAllInformation$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<InformationDto>>> {
    return getAllInformation(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllInformation$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllInformation(params?: GetAllInformation$Params, context?: HttpContext): Observable<Array<InformationDto>> {
    return this.getAllInformation$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<InformationDto>>): Array<InformationDto> => r.body)
    );
  }

  /** Path part for operation `deleteInformationByAppUserId()` */
  static readonly DeleteInformationByAppUserIdPath = '/api/information/deleteByAppUserId/{appUserId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteInformationByAppUserId()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteInformationByAppUserId$Response(params: DeleteInformationByAppUserId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteInformationByAppUserId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteInformationByAppUserId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteInformationByAppUserId(params: DeleteInformationByAppUserId$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteInformationByAppUserId$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `deleteInformation()` */
  static readonly DeleteInformationPath = '/api/information/delete/{infoID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteInformation()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteInformation$Response(params: DeleteInformation$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteInformation(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteInformation$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteInformation(params: DeleteInformation$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteInformation$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
