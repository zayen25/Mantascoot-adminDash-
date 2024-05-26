/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { addAddress } from '../fn/address-controller/add-address';
import { AddAddress$Params } from '../fn/address-controller/add-address';
import { AddressDto } from '../models/address-dto';
import { deleteAddressById } from '../fn/address-controller/delete-address-by-id';
import { DeleteAddressById$Params } from '../fn/address-controller/delete-address-by-id';
import { getAddressById } from '../fn/address-controller/get-address-by-id';
import { GetAddressById$Params } from '../fn/address-controller/get-address-by-id';
import { getAddressByInfoId } from '../fn/address-controller/get-address-by-info-id';
import { GetAddressByInfoId$Params } from '../fn/address-controller/get-address-by-info-id';
import { getAllAddresses } from '../fn/address-controller/get-all-addresses';
import { GetAllAddresses$Params } from '../fn/address-controller/get-all-addresses';
import { SuccessDto } from '../models/success-dto';
import { updateAddress } from '../fn/address-controller/update-address';
import { UpdateAddress$Params } from '../fn/address-controller/update-address';
import { updateAddressByInformationId } from '../fn/address-controller/update-address-by-information-id';
import { UpdateAddressByInformationId$Params } from '../fn/address-controller/update-address-by-information-id';

@Injectable({ providedIn: 'root' })
export class AddressControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateAddress()` */
  static readonly UpdateAddressPath = '/api/address/update';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateAddress()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateAddress$Response(params: UpdateAddress$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateAddress(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateAddress$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateAddress(params: UpdateAddress$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateAddress$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `updateAddressByInformationId()` */
  static readonly UpdateAddressByInformationIdPath = '/api/address/updateByInformationId/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateAddressByInformationId()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateAddressByInformationId$Response(params: UpdateAddressByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateAddressByInformationId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateAddressByInformationId$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateAddressByInformationId(params: UpdateAddressByInformationId$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateAddressByInformationId$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `addAddress()` */
  static readonly AddAddressPath = '/api/address/create/{informationId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `addAddress()` instead.
   *
   * This method doesn't expect any request body.
   */
  addAddress$Response(params: AddAddress$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return addAddress(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `addAddress$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  addAddress(params: AddAddress$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.addAddress$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getAddressById()` */
  static readonly GetAddressByIdPath = '/api/address/{addressId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAddressById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAddressById$Response(params: GetAddressById$Params, context?: HttpContext): Observable<StrictHttpResponse<AddressDto>> {
    return getAddressById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAddressById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAddressById(params: GetAddressById$Params, context?: HttpContext): Observable<AddressDto> {
    return this.getAddressById$Response(params, context).pipe(
      map((r: StrictHttpResponse<AddressDto>): AddressDto => r.body)
    );
  }

  /** Path part for operation `getAddressByInfoId()` */
  static readonly GetAddressByInfoIdPath = '/api/address/by-info/{infoId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAddressByInfoId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAddressByInfoId$Response(params: GetAddressByInfoId$Params, context?: HttpContext): Observable<StrictHttpResponse<AddressDto>> {
    return getAddressByInfoId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAddressByInfoId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAddressByInfoId(params: GetAddressByInfoId$Params, context?: HttpContext): Observable<AddressDto> {
    return this.getAddressByInfoId$Response(params, context).pipe(
      map((r: StrictHttpResponse<AddressDto>): AddressDto => r.body)
    );
  }

  /** Path part for operation `getAllAddresses()` */
  static readonly GetAllAddressesPath = '/api/address/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllAddresses()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllAddresses$Response(params?: GetAllAddresses$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AddressDto>>> {
    return getAllAddresses(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllAddresses$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllAddresses(params?: GetAllAddresses$Params, context?: HttpContext): Observable<Array<AddressDto>> {
    return this.getAllAddresses$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<AddressDto>>): Array<AddressDto> => r.body)
    );
  }

  /** Path part for operation `deleteAddressById()` */
  static readonly DeleteAddressByIdPath = '/api/address/delete/{addressId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteAddressById()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteAddressById$Response(params: DeleteAddressById$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteAddressById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteAddressById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteAddressById(params: DeleteAddressById$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteAddressById$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
