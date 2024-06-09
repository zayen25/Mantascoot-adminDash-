/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { VerificationDto } from '../../models/verification-dto';

export interface GetVerificationByInformationId$Params {
  informationId: number;
}

export function getVerificationByInformationId(http: HttpClient, rootUrl: string, params: GetVerificationByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<VerificationDto>>> {
  const rb = new RequestBuilder(rootUrl, getVerificationByInformationId.PATH, 'get');
  if (params) {
    rb.path('informationId', params.informationId, {});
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

getVerificationByInformationId.PATH = '/api/verifications/information/{informationId}';
