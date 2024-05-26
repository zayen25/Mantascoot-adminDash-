/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { AppUserDto } from '../../models/app-user-dto';

export interface GetUserByPhoneNumber$Params {
  phone: string;
}

export function getUserByPhoneNumber(http: HttpClient, rootUrl: string, params: GetUserByPhoneNumber$Params, context?: HttpContext): Observable<StrictHttpResponse<AppUserDto>> {
  const rb = new RequestBuilder(rootUrl, getUserByPhoneNumber.PATH, 'get');
  if (params) {
    rb.path('phone', params.phone, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<AppUserDto>;
    })
  );
}

getUserByPhoneNumber.PATH = '/api/app-users/by-phone/{phone}';
