/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ZoneDto } from '../../models/zone-dto';

export interface GetAllZones$Params {
}

export function getAllZones(http: HttpClient, rootUrl: string, params?: GetAllZones$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllZones.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<ZoneDto>>;
    })
  );
}

getAllZones.PATH = '/api/zone/all';
