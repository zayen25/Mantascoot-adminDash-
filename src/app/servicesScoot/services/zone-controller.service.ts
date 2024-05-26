/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { addZone } from '../fn/zone-controller/add-zone';
import { AddZone$Params } from '../fn/zone-controller/add-zone';
import { deleteZoneById } from '../fn/zone-controller/delete-zone-by-id';
import { DeleteZoneById$Params } from '../fn/zone-controller/delete-zone-by-id';
import { getAllZones } from '../fn/zone-controller/get-all-zones';
import { GetAllZones$Params } from '../fn/zone-controller/get-all-zones';
import { getZoneById } from '../fn/zone-controller/get-zone-by-id';
import { GetZoneById$Params } from '../fn/zone-controller/get-zone-by-id';
import { SuccessDto } from '../models/success-dto';
import { updateZone } from '../fn/zone-controller/update-zone';
import { UpdateZone$Params } from '../fn/zone-controller/update-zone';
import { ZoneDto } from '../models/zone-dto';

@Injectable({ providedIn: 'root' })
export class ZoneControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateZone()` */
  static readonly UpdateZonePath = '/api/zone/update/{zoneId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateZone()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateZone$Response(params: UpdateZone$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateZone(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateZone$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateZone(params: UpdateZone$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateZone$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `addZone()` */
  static readonly AddZonePath = '/api/zone/create';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `addZone()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addZone$Response(params: AddZone$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return addZone(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `addZone$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addZone(params: AddZone$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.addZone$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getZoneById()` */
  static readonly GetZoneByIdPath = '/api/zone/{zoneId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getZoneById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneById$Response(params: GetZoneById$Params, context?: HttpContext): Observable<StrictHttpResponse<ZoneDto>> {
    return getZoneById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getZoneById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneById(params: GetZoneById$Params, context?: HttpContext): Observable<ZoneDto> {
    return this.getZoneById$Response(params, context).pipe(
      map((r: StrictHttpResponse<ZoneDto>): ZoneDto => r.body)
    );
  }

  /** Path part for operation `getAllZones()` */
  static readonly GetAllZonesPath = '/api/zone/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllZones()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllZones$Response(params?: GetAllZones$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneDto>>> {
    return getAllZones(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllZones$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllZones(params?: GetAllZones$Params, context?: HttpContext): Observable<Array<ZoneDto>> {
    return this.getAllZones$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ZoneDto>>): Array<ZoneDto> => r.body)
    );
  }

  /** Path part for operation `deleteZoneById()` */
  static readonly DeleteZoneByIdPath = '/api/zone/delete/{zoneId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteZoneById()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteZoneById$Response(params: DeleteZoneById$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteZoneById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteZoneById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteZoneById(params: DeleteZoneById$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteZoneById$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
