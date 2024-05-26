/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';
import { ZoneNodeUpdateDto } from '../../models/zone-node-update-dto';

export interface UpdateZoneNode$Params {
  zoneNodeId: number;
      body: ZoneNodeUpdateDto
}

export function updateZoneNode(http: HttpClient, rootUrl: string, params: UpdateZoneNode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateZoneNode.PATH, 'put');
  if (params) {
    rb.path('zoneNodeId', params.zoneNodeId, {});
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

updateZoneNode.PATH = '/api/zone-node/update/{zoneNodeId}';
