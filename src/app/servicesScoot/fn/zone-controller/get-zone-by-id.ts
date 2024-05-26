/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ZoneDto } from '../../models/zone-dto';

export interface GetZoneById$Params {
  zoneId: number;
}

export function getZoneById(http: HttpClient, rootUrl: string, params: GetZoneById$Params, context?: HttpContext): Observable<StrictHttpResponse<ZoneDto>> {
  const rb = new RequestBuilder(rootUrl, getZoneById.PATH, 'get');
  if (params) {
    rb.path('zoneId', params.zoneId, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<ZoneDto>;
    })
  );
}

getZoneById.PATH = '/api/zone/{zoneId}';
