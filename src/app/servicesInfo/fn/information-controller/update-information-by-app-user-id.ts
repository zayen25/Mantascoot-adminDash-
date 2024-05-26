/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { InformationUpdateDto } from '../../models/information-update-dto';
import { SuccessDto } from '../../models/success-dto';

export interface UpdateInformationByAppUserId$Params {
  Authorization: string;
  appUserId: number;
      body: InformationUpdateDto
}

export function updateInformationByAppUserId(http: HttpClient, rootUrl: string, params: UpdateInformationByAppUserId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateInformationByAppUserId.PATH, 'put');
  if (params) {
    rb.header('Authorization', params.Authorization, {});
    rb.path('appUserId', params.appUserId, {});
    rb.body(params.body, 'application/json');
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

updateInformationByAppUserId.PATH = '/api/information/updateByAppUserId/{appUserId}';
