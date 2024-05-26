/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { WalletDto } from '../../models/wallet-dto';

export interface GetWalletByInfoId$Params {
  infoId: number;
}

export function getWalletByInfoId(http: HttpClient, rootUrl: string, params: GetWalletByInfoId$Params, context?: HttpContext): Observable<StrictHttpResponse<WalletDto>> {
  const rb = new RequestBuilder(rootUrl, getWalletByInfoId.PATH, 'get');
  if (params) {
    rb.path('infoId', params.infoId, {});
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<WalletDto>;
    })
  );
}

getWalletByInfoId.PATH = '/api/wallet/by-info/{infoId}';
