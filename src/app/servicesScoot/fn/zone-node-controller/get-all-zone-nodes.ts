/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ZoneNodeDto } from '../../models/zone-node-dto';

export interface GetAllZoneNodes$Params {
}

export function getAllZoneNodes(http: HttpClient, rootUrl: string, params?: GetAllZoneNodes$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneNodeDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllZoneNodes.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<ZoneNodeDto>>;
    })
  );
}

getAllZoneNodes.PATH = '/api/zone-node/all';
