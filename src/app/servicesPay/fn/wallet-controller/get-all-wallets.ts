/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { WalletDto } from '../../models/wallet-dto';

export interface GetAllWallets$Params {
}

export function getAllWallets(http: HttpClient, rootUrl: string, params?: GetAllWallets$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<WalletDto>>> {
  const rb = new RequestBuilder(rootUrl, getAllWallets.PATH, 'get');
  if (params) {
  }

  return http.request(
    rb.build({ responseType: 'json', accept: '*/*', context })
  ).pipe(
    filter((r: any): r is HttpResponse<any> => r instanceof HttpResponse),
    map((r: HttpResponse<any>) => {
      return r as StrictHttpResponse<Array<WalletDto>>;
    })
  );
}

getAllWallets.PATH = '/api/wallet/all';
