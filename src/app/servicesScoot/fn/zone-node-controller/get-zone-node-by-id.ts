/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ZoneNodeDto } from '../../models/zone-node-dto';

export interface GetZoneNodeById$Params {
  zoneNodeId: number;
}

export function getZoneNodeById(http: HttpClient, rootUrl: string, params: GetZoneNodeById$Params, context?: HttpContext): Observable<StrictHttpResponse<ZoneNodeDto>> {
  const rb = new RequestBuilder(rootUrl, getZoneNodeById.PATH, 'get');
  if (params) {
    rb.path('zoneNodeId', params.zoneNodeId, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<ZoneNodeDto>;
    })
  );
}

getZoneNodeById.PATH = '/api/zone-node/{zoneNodeId}';
