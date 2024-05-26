/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface ScanQrCode$Params {
  scooterID: number;
  qrCode: string;
  userID: number;
}

export function scanQrCode(http: HttpClient, rootUrl: string, params: ScanQrCode$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, scanQrCode.PATH, 'post');
  if (params) {
    rb.path('scooterID', params.scooterID, {});
    rb.query('qrCode', params.qrCode, {});
    rb.query('userID', params.userID, {});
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

scanQrCode.PATH = '/api/scooters/scan-qr-code/{scooterID}';
