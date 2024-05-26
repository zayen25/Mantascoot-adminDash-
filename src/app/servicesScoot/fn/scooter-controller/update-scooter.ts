/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ScooterDto } from '../../models/scooter-dto';
import { SuccessDto } from '../../models/success-dto';

export interface UpdateScooter$Params {
  scooterID: number;
      body: ScooterDto
}

export function updateScooter(http: HttpClient, rootUrl: string, params: UpdateScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateScooter.PATH, 'put');
  if (params) {
    rb.path('scooterID', params.scooterID, {});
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

updateScooter.PATH = '/api/scooters/update/{scooterID}';
