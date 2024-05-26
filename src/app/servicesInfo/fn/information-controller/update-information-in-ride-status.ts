/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { SuccessDto } from '../../models/success-dto';

export interface UpdateInformationInRideStatus$Params {
  infoID: number;
  inRide: boolean;
}

export function updateInformationInRideStatus(http: HttpClient, rootUrl: string, params: UpdateInformationInRideStatus$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateInformationInRideStatus.PATH, 'put');
  if (params) {
    rb.path('infoID', params.infoID, {});
    rb.path('inRide', params.inRide, {});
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

updateInformationInRideStatus.PATH = '/api/information/updateInRideStatus/{infoID}/{inRide}';
