/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { InformationDto } from '../../models/information-dto';

export interface GetAllInformation$Params {
}

export function getAllInformation(http: HttpClient, rootUrl: string, params?: GetAllInformation$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<InformationDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllInformation.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<InformationDto>>;
    })
  );
}

getAllInformation.PATH = '/api/information/all';
