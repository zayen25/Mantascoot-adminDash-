/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { Information } from '../../models/information';

export interface CreateInfo$Params {
  userID: number;
  firstName: string;
  lastName: string;
  Authorization: string;
}

export function createInfo(http: HttpClient, rootUrl: string, params: CreateInfo$Params, context?: HttpContext): Observable<StrictHttpResponse<Information>> {
  const rb = new RequestBuilder(rootUrl, createInfo.PATH, 'post');
  if (params) {
    rb.path('userID', params.userID, {});
    rb.path('firstName', params.firstName, {});
    rb.path('lastName', params.lastName, {});
    rb.header('Authorization', params.Authorization, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Information>;
    })
  );
}

createInfo.PATH = '/api/information/create/{userID}/{firstName}/{lastName}';
