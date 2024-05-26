/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { RideDto } from '../../models/ride-dto';

export interface GetRidesByScooterId$Params {
  scooterID: number;
}

export function getRidesByScooterId(http: HttpClient, rootUrl: string, params: GetRidesByScooterId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<RideDto>>> {
  const rb = new RequestBuilder(rootUrl, getRidesByScooterId.PATH, 'get');
  if (params) {
    rb.path('scooterID', params.scooterID, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<RideDto>>;
    })
  );
}

getRidesByScooterId.PATH = '/api/ride/scooter/{scooterID}';
