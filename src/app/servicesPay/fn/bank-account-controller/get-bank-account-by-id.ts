/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { BankAccountDto } from '../../models/bank-account-dto';

export interface GetBankAccountById$Params {
  bankAccountID: number;
}

export function getBankAccountById(http: HttpClient, rootUrl: string, params: GetBankAccountById$Params, context?: HttpContext): Observable<StrictHttpResponse<BankAccountDto>> {
  const rb = new RequestBuilder(rootUrl, getBankAccountById.PATH, 'get');
  if (params) {
    rb.path('bankAccountID', params.bankAccountID, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<BankAccountDto>;
    })
  );
}

getBankAccountById.PATH = '/api/bank-account/{bankAccountID}';
