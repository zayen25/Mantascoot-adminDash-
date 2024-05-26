/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { ContactDto } from '../models/contact-dto';
import { deleteContact } from '../fn/contact-controller/delete-contact';
import { DeleteContact$Params } from '../fn/contact-controller/delete-contact';
import { deleteContactsByInformationId } from '../fn/contact-controller/delete-contacts-by-information-id';
import { DeleteContactsByInformationId$Params } from '../fn/contact-controller/delete-contacts-by-information-id';
import { getAllContacts } from '../fn/contact-controller/get-all-contacts';
import { GetAllContacts$Params } from '../fn/contact-controller/get-all-contacts';
import { getContactById } from '../fn/contact-controller/get-contact-by-id';
import { GetContactById$Params } from '../fn/contact-controller/get-contact-by-id';
import { getContactsByInformationId } from '../fn/contact-controller/get-contacts-by-information-id';
import { GetContactsByInformationId$Params } from '../fn/contact-controller/get-contacts-by-information-id';
import { sendContact } from '../fn/contact-controller/send-contact';
import { SendContact$Params } from '../fn/contact-controller/send-contact';
import { SuccessDto } from '../models/success-dto';

@Injectable({ providedIn: 'root' })
export class ContactControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `sendContact()` */
  static readonly SendContactPath = '/api/contacts/send/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `sendContact()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  sendContact$Response(params: SendContact$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return sendContact(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `sendContact$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  sendContact(params: SendContact$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.sendContact$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getContactById()` */
  static readonly GetContactByIdPath = '/api/contacts/{contactID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getContactById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getContactById$Response(params: GetContactById$Params, context?: HttpContext): Observable<StrictHttpResponse<ContactDto>> {
    return getContactById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getContactById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getContactById(params: GetContactById$Params, context?: HttpContext): Observable<ContactDto> {
    return this.getContactById$Response(params, context).pipe(
      map((r: StrictHttpResponse<ContactDto>): ContactDto => r.body)
    );
  }

  /** Path part for operation `getContactsByInformationId()` */
  static readonly GetContactsByInformationIdPath = '/api/contacts/contactsByInformation/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getContactsByInformationId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getContactsByInformationId$Response(params: GetContactsByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ContactDto>>> {
    return getContactsByInformationId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getContactsByInformationId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getContactsByInformationId(params: GetContactsByInformationId$Params, context?: HttpContext): Observable<Array<ContactDto>> {
    return this.getContactsByInformationId$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ContactDto>>): Array<ContactDto> => r.body)
    );
  }

  /** Path part for operation `getAllContacts()` */
  static readonly GetAllContactsPath = '/api/contacts/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllContacts()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllContacts$Response(params?: GetAllContacts$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ContactDto>>> {
    return getAllContacts(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllContacts$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllContacts(params?: GetAllContacts$Params, context?: HttpContext): Observable<Array<ContactDto>> {
    return this.getAllContacts$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ContactDto>>): Array<ContactDto> => r.body)
    );
  }

  /** Path part for operation `deleteContactsByInformationId()` */
  static readonly DeleteContactsByInformationIdPath = '/api/contacts/deleteContactsByInformation/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteContactsByInformationId()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteContactsByInformationId$Response(params: DeleteContactsByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteContactsByInformationId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteContactsByInformationId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteContactsByInformationId(params: DeleteContactsByInformationId$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteContactsByInformationId$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `deleteContact()` */
  static readonly DeleteContactPath = '/api/contacts/delete/{contactID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteContact()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteContact$Response(params: DeleteContact$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteContact(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteContact$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteContact(params: DeleteContact$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteContact$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
