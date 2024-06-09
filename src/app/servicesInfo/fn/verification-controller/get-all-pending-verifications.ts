/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { VerificationDto } from '../../models/verification-dto';

export interface GetAllPendingVerifications$Params {
}

export function getAllPendingVerifications(http: HttpClient, rootUrl: string, params?: GetAllPendingVerifications$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<VerificationDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllPendingVerifications.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<VerificationDto>>;
    })
  );
}

getAllPendingVerifications.PATH = '/api/verifications/pending';
