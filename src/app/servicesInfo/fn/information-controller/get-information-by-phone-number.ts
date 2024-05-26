/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { InformationDto } from '../../models/information-dto';

export interface GetInformationByPhoneNumber$Params {
  Authorization: string;
  phone: string;
}

export function getInformationByPhoneNumber(http: HttpClient, rootUrl: string, params: GetInformationByPhoneNumber$Params, context?: HttpContext): Observable<StrictHttpResponse<InformationDto>> {
  const rb = new RequestBuilder(rootUrl, getInformationByPhoneNumber.PATH, 'get');
  if (params) {
    rb.header('Authorization', params.Authorization, {});
    rb.path('phone', params.phone, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<InformationDto>;
    })
  );
}

getInformationByPhoneNumber.PATH = '/api/information/getByPhone/{phone}';
