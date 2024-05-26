/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { RideDto } from '../../models/ride-dto';

export interface GetRideById$Params {
  rideID: number;
}

export function getRideById(http: HttpClient, rootUrl: string, params: GetRideById$Params, context?: HttpContext): Observable<StrictHttpResponse<RideDto>> {
  const rb = new RequestBuilder(rootUrl, getRideById.PATH, 'get');
  if (params) {
    rb.path('rideID', params.rideID, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<RideDto>;
    })
  );
}

getRideById.PATH = '/api/ride/{rideID}';
