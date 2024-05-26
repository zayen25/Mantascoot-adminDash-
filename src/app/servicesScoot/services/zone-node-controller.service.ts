/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { addZoneNode } from '../fn/zone-node-controller/add-zone-node';
import { AddZoneNode$Params } from '../fn/zone-node-controller/add-zone-node';
import { deleteZoneNodeById } from '../fn/zone-node-controller/delete-zone-node-by-id';
import { DeleteZoneNodeById$Params } from '../fn/zone-node-controller/delete-zone-node-by-id';
import { getAllZoneNodes } from '../fn/zone-node-controller/get-all-zone-nodes';
import { GetAllZoneNodes$Params } from '../fn/zone-node-controller/get-all-zone-nodes';
import { getZoneNodeById } from '../fn/zone-node-controller/get-zone-node-by-id';
import { GetZoneNodeById$Params } from '../fn/zone-node-controller/get-zone-node-by-id';
import { getZoneNodesByZoneId } from '../fn/zone-node-controller/get-zone-nodes-by-zone-id';
import { GetZoneNodesByZoneId$Params } from '../fn/zone-node-controller/get-zone-nodes-by-zone-id';
import { SuccessDto } from '../models/success-dto';
import { updateZoneNode } from '../fn/zone-node-controller/update-zone-node';
import { UpdateZoneNode$Params } from '../fn/zone-node-controller/update-zone-node';
import { ZoneNodeDto } from '../models/zone-node-dto';

@Injectable({ providedIn: 'root' })
export class ZoneNodeControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `updateZoneNode()` */
  static readonly UpdateZoneNodePath = '/api/zone-node/update/{zoneNodeId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateZoneNode()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateZoneNode$Response(params: UpdateZoneNode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return updateZoneNode(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateZoneNode$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateZoneNode(params: UpdateZoneNode$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.updateZoneNode$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `addZoneNode()` */
  static readonly AddZoneNodePath = '/api/zone-node/create/{zoneId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `addZoneNode()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addZoneNode$Response(params: AddZoneNode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return addZoneNode(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `addZoneNode$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addZoneNode(params: AddZoneNode$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.addZoneNode$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getZoneNodeById()` */
  static readonly GetZoneNodeByIdPath = '/api/zone-node/{zoneNodeId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getZoneNodeById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneNodeById$Response(params: GetZoneNodeById$Params, context?: HttpContext): Observable<StrictHttpResponse<ZoneNodeDto>> {
    return getZoneNodeById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getZoneNodeById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneNodeById(params: GetZoneNodeById$Params, context?: HttpContext): Observable<ZoneNodeDto> {
    return this.getZoneNodeById$Response(params, context).pipe(
      map((r: StrictHttpResponse<ZoneNodeDto>): ZoneNodeDto => r.body)
    );
  }

  /** Path part for operation `getZoneNodesByZoneId()` */
  static readonly GetZoneNodesByZoneIdPath = '/api/zone-node/by-zone/{zoneId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getZoneNodesByZoneId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneNodesByZoneId$Response(params: GetZoneNodesByZoneId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneNodeDto>>> {
    return getZoneNodesByZoneId(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getZoneNodesByZoneId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getZoneNodesByZoneId(params: GetZoneNodesByZoneId$Params, context?: HttpContext): Observable<Array<ZoneNodeDto>> {
    return this.getZoneNodesByZoneId$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ZoneNodeDto>>): Array<ZoneNodeDto> => r.body)
    );
  }

  /** Path part for operation `getAllZoneNodes()` */
  static readonly GetAllZoneNodesPath = '/api/zone-node/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllZoneNodes()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllZoneNodes$Response(params?: GetAllZoneNodes$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneNodeDto>>> {
    return getAllZoneNodes(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllZoneNodes$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllZoneNodes(params?: GetAllZoneNodes$Params, context?: HttpContext): Observable<Array<ZoneNodeDto>> {
    return this.getAllZoneNodes$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<ZoneNodeDto>>): Array<ZoneNodeDto> => r.body)
    );
  }

  /** Path part for operation `deleteZoneNodeById()` */
  static readonly DeleteZoneNodeByIdPath = '/api/zone-node/delete/{zoneNodeId}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteZoneNodeById()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteZoneNodeById$Response(params: DeleteZoneNodeById$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteZoneNodeById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteZoneNodeById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteZoneNodeById(params: DeleteZoneNodeById$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteZoneNodeById$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
