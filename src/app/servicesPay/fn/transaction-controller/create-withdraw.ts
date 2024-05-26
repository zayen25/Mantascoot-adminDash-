/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface CreateWithdraw$Params {
  amount: number;
  infoId: number;
  Authorization: string;
}

export function createWithdraw(http: HttpClient, rootUrl: string, params: CreateWithdraw$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, createWithdraw.PATH, 'post');
  if (params) {
    rb.path('amount', params.amount, {});
    rb.path('infoId', params.infoId, {});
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

createWithdraw.PATH = '/api/transaction/createWithdraw/{amount}/{infoId}';
