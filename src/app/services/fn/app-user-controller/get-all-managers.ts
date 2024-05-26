/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { AppUserDto } from '../../models/app-user-dto';

export interface GetAllManagers$Params {
}

export function getAllManagers(http: HttpClient, rootUrl: string, params?: GetAllManagers$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AppUserDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllManagers.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<AppUserDto>>;
    })
  );
}

getAllManagers.PATH = '/api/app-users/manager/all';
