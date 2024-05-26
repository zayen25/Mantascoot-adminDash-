/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ScooterDto } from '../../models/scooter-dto';

export interface GetScooterById$Params {
  scooterID: number;
}

export function getScooterById(http: HttpClient, rootUrl: string, params: GetScooterById$Params, context?: HttpContext): Observable<StrictHttpResponse<ScooterDto>> {
  const rb = new RequestBuilder(rootUrl, getScooterById.PATH, 'get');
  if (params) {
    rb.path('scooterID', params.scooterID, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<ScooterDto>;
    })
  );
}

getScooterById.PATH = '/api/scooters/{scooterID}';
