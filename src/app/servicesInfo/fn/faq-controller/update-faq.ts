/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { StrictHttpResponse } from '../../strict-http-response';
import { RequestBuilder } from '../../request-builder';

import { FaqUpdateDto } from '../../models/faq-update-dto';
import { SuccessDto } from '../../models/success-dto';

export interface UpdateFaq$Params {
  faqID: number;
      body: FaqUpdateDto
}

export function updateFaq(http: HttpClient, rootUrl: string, params: UpdateFaq$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
  const rb = new RequestBuilder(rootUrl, updateFaq.PATH, 'put');
  if (params) {
    rb.path('faqID', params.faqID, {});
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

updateFaq.PATH = '/api/faqs/update/{faqID}';
