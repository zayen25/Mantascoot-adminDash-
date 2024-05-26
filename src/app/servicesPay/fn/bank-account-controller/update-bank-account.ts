/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { BankAccountUpdateDto } from '../../models/bank-account-update-dto';
import { SuccessDto } from '../../models/success-dto';

export interface UpdateBankAccount$Params {
  bankAccountID: number;
      body: BankAccountUpdateDto
}

export function updateBankAccount(http: HttpClient, rootUrl: string, params: UpdateBankAccount$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateBankAccount.PATH, 'put');
  if (params) {
    rb.path('bankAccountID', params.bankAccountID, {});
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

updateBankAccount.PATH = '/api/bank-account/update/{bankAccountID}';
