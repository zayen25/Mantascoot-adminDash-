/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { VerificationDto } from '../../models/verification-dto';

export interface CreateVerification$Params {
  verificationDocumentType: 'CIN' | 'PASSPORT' | 'DRIVING_LICENSE';
  informationId: number;
      body?: {
'documentImage': Blob;
}
}

export function createVerification(http: HttpClient, rootUrl: string, params: CreateVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<VerificationDto>> {
  const rb = new RequestBuilder(rootUrl, createVerification.PATH, 'post');
  if (params) {
    rb.path('verificationDocumentType', params.verificationDocumentType, {});
    rb.path('informationId', params.informationId, {});
    rb.body(params.body, 'application/json');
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

createVerification.PATH = '/api/verifications/create/{verificationDocumentType}/{informationId}';
