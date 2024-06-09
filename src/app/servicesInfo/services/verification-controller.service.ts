/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { acceptVerification } from '../fn/verification-controller/accept-verification';
import { AcceptVerification$Params } from '../fn/verification-controller/accept-verification';
import { createVerification } from '../fn/verification-controller/create-verification';
import { CreateVerification$Params } from '../fn/verification-controller/create-verification';
import { deleteVerification } from '../fn/verification-controller/delete-verification';
import { DeleteVerification$Params } from '../fn/verification-controller/delete-verification';
import { getAllPendingVerifications } from '../fn/verification-controller/get-all-pending-verifications';
import { GetAllPendingVerifications$Params } from '../fn/verification-controller/get-all-pending-verifications';
import { getAllVerifications } from '../fn/verification-controller/get-all-verifications';
import { GetAllVerifications$Params } from '../fn/verification-controller/get-all-verifications';
import { getVerificationById } from '../fn/verification-controller/get-verification-by-id';
import { GetVerificationById$Params } from '../fn/verification-controller/get-verification-by-id';
import { getVerificationByInformationId } from '../fn/verification-controller/get-verification-by-information-id';
import { GetVerificationByInformationId$Params } from '../fn/verification-controller/get-verification-by-information-id';
import { rejectVerification } from '../fn/verification-controller/reject-verification';
import { RejectVerification$Params } from '../fn/verification-controller/reject-verification';
import { SuccessDto } from '../models/success-dto';
import { VerificationDto } from '../models/verification-dto';

@Injectable({ providedIn: 'root' })
export class VerificationControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `rejectVerification()` */
  static readonly RejectVerificationPath = '/api/verifications/reject/{verificationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `rejectVerification()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  rejectVerification$Response(params: RejectVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return rejectVerification(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `rejectVerification$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  rejectVerification(params: RejectVerification$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.rejectVerification$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createVerification()` */
  static readonly CreateVerificationPath = '/api/verifications/create/{verificationDocumentType}/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createVerification()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createVerification$Response(params: CreateVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<VerificationDto>> {
    return createVerification(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createVerification$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createVerification(params: CreateVerification$Params, context?: HttpContext): Observable<VerificationDto> {
    return this.createVerification$Response(params, context).pipe(
      map((r: StrictHttpResponse<VerificationDto>): VerificationDto => r.body)
    );
  }

  /** Path part for operation `acceptVerification()` */
  static readonly AcceptVerificationPath = '/api/verifications/accept/{verificationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `acceptVerification()` instead.
   *
   * This method doesn't expect any request body.
   */
  acceptVerification$Response(params: AcceptVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return acceptVerification(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `acceptVerification$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  acceptVerification(params: AcceptVerification$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.acceptVerification$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getVerificationById()` */
  static readonly GetVerificationByIdPath = '/api/verifications/{verificationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getVerificationById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getVerificationById$Response(params: GetVerificationById$Params, context?: HttpContext): Observable<StrictHttpResponse<VerificationDto>> {
    return getVerificationById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getVerificationById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getVerificationById(params: GetVerificationById$Params, context?: HttpContext): Observable<VerificationDto> {
    return this.getVerificationById$Response(params, context).pipe(
      map((r: StrictHttpResponse<VerificationDto>): VerificationDto => r.body)
    );
  }

  /** Path part for operation `getAllPendingVerifications()` */
  static readonly GetAllPendingVerificationsPath = '/api/verifications/pending';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllPendingVerifications()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllPendingVerifications$Response(params?: GetAllPendingVerifications$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<VerificationDto>>> {
    return getAllPendingVerifications(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllPendingVerifications$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllPendingVerifications(params?: GetAllPendingVerifications$Params, context?: HttpContext): Observable<Array<VerificationDto>> {
    return this.getAllPendingVerifications$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<VerificationDto>>): Array<VerificationDto> => r.body)
    );
  }

  /** Path part for operation `getVerificationByInformationId()` */
  static readonly GetVerificationByInformationIdPath = '/api/verifications/information/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getVerificationByInformationId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getVerificationByInformationId$Response(params: GetVerificationByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<VerificationDto>>> {
    return getVerificationByInformationId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getVerificationByInformationId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getVerificationByInformationId(params: GetVerificationByInformationId$Params, context?: HttpContext): Observable<Array<VerificationDto>> {
    return this.getVerificationByInformationId$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<VerificationDto>>): Array<VerificationDto> => r.body)
    );
  }

  /** Path part for operation `getAllVerifications()` */
  static readonly GetAllVerificationsPath = '/api/verifications/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllVerifications()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllVerifications$Response(params?: GetAllVerifications$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<VerificationDto>>> {
    return getAllVerifications(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllVerifications$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllVerifications(params?: GetAllVerifications$Params, context?: HttpContext): Observable<Array<VerificationDto>> {
    return this.getAllVerifications$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<VerificationDto>>): Array<VerificationDto> => r.body)
    );
  }

  /** Path part for operation `deleteVerification()` */
  static readonly DeleteVerificationPath = '/api/verifications/delete/{verificationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteVerification()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteVerification$Response(params: DeleteVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteVerification(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteVerification$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteVerification(params: DeleteVerification$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteVerification$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
