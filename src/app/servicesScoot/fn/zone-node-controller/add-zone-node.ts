/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';
import { ZoneNodeNewDto } from '../../models/zone-node-new-dto';

export interface AddZoneNode$Params {
  zoneId: number;
      body: ZoneNodeNewDto
}

export function addZoneNode(http: HttpClient, rootUrl: string, params: AddZoneNode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, addZoneNode.PATH, 'post');
  if (params) {
    rb.path('zoneId', params.zoneId, {});
    rb.body(params.body, 'application/json');
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<SuccessDto>;
    })
  );
}

addZoneNode.PATH = '/api/zone-node/create/{zoneId}';
