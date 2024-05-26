/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { RideDto } from '../../models/ride-dto';

export interface GetAllRides1$Params {
}

export function getAllRides1(http: HttpClient, rootUrl: string, params?: GetAllRides1$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<RideDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllRides1.PATH, 'get');
  if (params) {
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

getAllRides1.PATH = '/api/ride/all';
