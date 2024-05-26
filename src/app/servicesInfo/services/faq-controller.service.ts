/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { createFaq } from '../fn/faq-controller/create-faq';
import { CreateFaq$Params } from '../fn/faq-controller/create-faq';
import { deleteFaq } from '../fn/faq-controller/delete-faq';
import { DeleteFaq$Params } from '../fn/faq-controller/delete-faq';
import { FaqDto } from '../models/faq-dto';
import { getAllFaQs } from '../fn/faq-controller/get-all-fa-qs';
import { GetAllFaQs$Params } from '../fn/faq-controller/get-all-fa-qs';
import { getFaqById } from '../fn/faq-controller/get-faq-by-id';
import { GetFaqById$Params } from '../fn/faq-controller/get-faq-by-id';
import { SuccessDto } from '../models/success-dto';
import { updateFaq } from '../fn/faq-controller/update-faq';
import { UpdateFaq$Params } from '../fn/faq-controller/update-faq';

@Injectable({ providedIn: 'root' })
export class FaqControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateFaq()` */
  static readonly UpdateFaqPath = '/api/faqs/update/{faqID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateFaq()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateFaq$Response(params: UpdateFaq$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateFaq(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateFaq$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateFaq(params: UpdateFaq$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateFaq$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `createFaq()` */
  static readonly CreateFaqPath = '/api/faqs/create';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `createFaq()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createFaq$Response(params: CreateFaq$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return createFaq(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `createFaq$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  createFaq(params: CreateFaq$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.createFaq$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getFaqById()` */
  static readonly GetFaqByIdPath = '/api/faqs/{faqID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getFaqById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getFaqById$Response(params: GetFaqById$Params, context?: HttpContext): Observable<StrictHttpResponse<FaqDto>> {
    return getFaqById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getFaqById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getFaqById(params: GetFaqById$Params, context?: HttpContext): Observable<FaqDto> {
    return this.getFaqById$Response(params, context).pipe(
      map((r: StrictHttpResponse<FaqDto>): FaqDto => r.body)
    );
  }

  /** Path part for operation `getAllFaQs()` */
  static readonly GetAllFaQsPath = '/api/faqs/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllFaQs()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllFaQs$Response(params?: GetAllFaQs$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<FaqDto>>> {
    return getAllFaQs(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllFaQs$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllFaQs(params?: GetAllFaQs$Params, context?: HttpContext): Observable<Array<FaqDto>> {
    return this.getAllFaQs$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<FaqDto>>): Array<FaqDto> => r.body)
    );
  }

  /** Path part for operation `deleteFaq()` */
  static readonly DeleteFaqPath = '/api/faqs/delete/{faqID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteFaq()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteFaq$Response(params: DeleteFaq$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteFaq(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteFaq$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteFaq(params: DeleteFaq$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteFaq$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
