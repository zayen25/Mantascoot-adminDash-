/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { FaqDto } from '../../models/faq-dto';

export interface GetAllFaQs$Params {
}

export function getAllFaQs(http: HttpClient, rootUrl: string, params?: GetAllFaQs$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<FaqDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllFaQs.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<FaqDto>>;
    })
  );
}

getAllFaQs.PATH = '/api/faqs/all';
