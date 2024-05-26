/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ZoneNodeDto } from '../../models/zone-node-dto';

export interface GetZoneNodesByZoneId$Params {
  zoneId: number;
}

export function getZoneNodesByZoneId(http: HttpClient, rootUrl: string, params: GetZoneNodesByZoneId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ZoneNodeDto>>> {
  const rb = new RequestBuilder(rootUrl, getZoneNodesByZoneId.PATH, 'get');
  if (params) {
    rb.path('zoneId', params.zoneId, {});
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

getZoneNodesByZoneId.PATH = '/api/zone-node/by-zone/{zoneId}';
