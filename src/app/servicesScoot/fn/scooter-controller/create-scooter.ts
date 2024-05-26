/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface CreateScooter$Params {
  pricePerMinute: number;
}

export function createScooter(http: HttpClient, rootUrl: string, params: CreateScooter$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, createScooter.PATH, 'post');
  if (params) {
    rb.path('pricePerMinute', params.pricePerMinute, {});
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

createScooter.PATH = '/api/scooters/create/{pricePerMinute}';
