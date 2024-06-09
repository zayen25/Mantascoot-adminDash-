/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface DeleteVerification$Params {
  verificationId: number;
}

export function deleteVerification(http: HttpClient, rootUrl: string, params: DeleteVerification$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, deleteVerification.PATH, 'delete');
  if (params) {
    rb.path('verificationId', params.verificationId, {});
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

deleteVerification.PATH = '/api/verifications/delete/{verificationId}';
