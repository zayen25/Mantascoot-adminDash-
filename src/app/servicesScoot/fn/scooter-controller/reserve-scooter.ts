/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface ReserveScooter$Params {
  scooterID: number;
  userID: number;
}

export function reserveScooter(http: HttpClient, rootUrl: string, params: ReserveScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, reserveScooter.PATH, 'post');
  if (params) {
    rb.path('scooterID', params.scooterID, {});
    rb.query('userID', params.userID, {});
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

reserveScooter.PATH = '/api/scooters/reserve/{scooterID}';
