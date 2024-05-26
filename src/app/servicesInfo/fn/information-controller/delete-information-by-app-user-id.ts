/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface DeleteInformationByAppUserId$Params {
  appUserId: number;
  Authorization: string;
}

export function deleteInformationByAppUserId(http: HttpClient, rootUrl: string, params: DeleteInformationByAppUserId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, deleteInformationByAppUserId.PATH, 'delete');
  if (params) {
    rb.path('appUserId', params.appUserId, {});
    rb.header('Authorization', params.Authorization, {});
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

deleteInformationByAppUserId.PATH = '/api/information/deleteByAppUserId/{appUserId}';
