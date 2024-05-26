/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';
import { ZoneUpdateDto } from '../../models/zone-update-dto';

export interface UpdateZone$Params {
  zoneId: number;
      body: ZoneUpdateDto
}

export function updateZone(http: HttpClient, rootUrl: string, params: UpdateZone$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateZone.PATH, 'put');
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

updateZone.PATH = '/api/zone/update/{zoneId}';
