/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { VerificationDto } from '../../models/verification-dto';

export interface GetVerificationById$Params {
  verificationId: number;
}

export function getVerificationById(http: HttpClient, rootUrl: string, params: GetVerificationById$Params, context?: HttpContext): Observable<StrictHttpResponse<VerificationDto>> {
  const rb = new RequestBuilder(rootUrl, getVerificationById.PATH, 'get');
  if (params) {
    rb.path('verificationId', params.verificationId, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<VerificationDto>;
    })
  );
}

getVerificationById.PATH = '/api/verifications/{verificationId}';
