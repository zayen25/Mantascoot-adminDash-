/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { AddressUpdateDto } from '../../models/address-update-dto';
import { SuccessDto } from '../../models/success-dto';

export interface UpdateAddressByInformationId$Params {
  informationId: number;
      body: AddressUpdateDto
}

export function updateAddressByInformationId(http: HttpClient, rootUrl: string, params: UpdateAddressByInformationId$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateAddressByInformationId.PATH, 'put');
  if (params) {
    rb.path('informationId', params.informationId, {});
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

updateAddressByInformationId.PATH = '/api/address/updateByInformationId/{informationId}';
