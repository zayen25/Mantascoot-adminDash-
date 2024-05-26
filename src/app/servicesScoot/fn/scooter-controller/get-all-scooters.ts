/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { ScooterDto } from '../../models/scooter-dto';

export interface GetAllScooters$Params {
}

export function getAllScooters(http: HttpClient, rootUrl: string, params?: GetAllScooters$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<ScooterDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllScooters.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<ScooterDto>>;
    })
  );
}

getAllScooters.PATH = '/api/scooters/all';
