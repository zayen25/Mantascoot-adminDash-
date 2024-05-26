/* tslint:disable */
/* eslint-disable */
import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';

import { AppUserDto } from '../models/app-user-dto';
import { changePassword } from '../fn/app-user-controller/change-password';
import { ChangePassword$Params } from '../fn/app-user-controller/change-password';
import { deleteUser } from '../fn/app-user-controller/delete-user';
import { DeleteUser$Params } from '../fn/app-user-controller/delete-user';
import { getAllAdmins } from '../fn/app-user-controller/get-all-admins';
import { GetAllAdmins$Params } from '../fn/app-user-controller/get-all-admins';
import { getAllClients } from '../fn/app-user-controller/get-all-clients';
import { GetAllClients$Params } from '../fn/app-user-controller/get-all-clients';
import { getAllManagers } from '../fn/app-user-controller/get-all-managers';
import { GetAllManagers$Params } from '../fn/app-user-controller/get-all-managers';
import { getAllUsers } from '../fn/app-user-controller/get-all-users';
import { GetAllUsers$Params } from '../fn/app-user-controller/get-all-users';
import { getUserById } from '../fn/app-user-controller/get-user-by-id';
import { GetUserById$Params } from '../fn/app-user-controller/get-user-by-id';
import { getUserByPhoneNumber } from '../fn/app-user-controller/get-user-by-phone-number';
import { GetUserByPhoneNumber$Params } from '../fn/app-user-controller/get-user-by-phone-number';
import { SuccessDto } from '../models/success-dto';

@Injectable({ providedIn: 'root' })
export class AppUserControllerService extends BaseService {
  constructor(config: ApiConfiguration, http: HttpClient) {
    super(config, http);
  }

  /** Path part for operation `changePassword()` */
  static readonly ChangePasswordPath = '/api/app-users/changePassword';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `changePassword()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  changePassword$Response(params: ChangePassword$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return changePassword(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `changePassword$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  changePassword(params: ChangePassword$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.changePassword$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

  /** Path part for operation `getUserById()` */
  static readonly GetUserByIdPath = '/api/app-users/{userID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getUserById()` instead.
   *
   * This method doesn't expect any request body.
   */
  getUserById$Response(params: GetUserById$Params, context?: HttpContext): Observable<StrictHttpResponse<AppUserDto>> {
    return getUserById(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getUserById$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getUserById(params: GetUserById$Params, context?: HttpContext): Observable<AppUserDto> {
    return this.getUserById$Response(params, context).pipe(
      map((r: StrictHttpResponse<AppUserDto>): AppUserDto => r.body)
    );
  }

  /** Path part for operation `getAllManagers()` */
  static readonly GetAllManagersPath = '/api/app-users/manager/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllManagers()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllManagers$Response(params?: GetAllManagers$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AppUserDto>>> {
    return getAllManagers(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllManagers$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllManagers(params?: GetAllManagers$Params, context?: HttpContext): Observable<Array<AppUserDto>> {
    return this.getAllManagers$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<AppUserDto>>): Array<AppUserDto> => r.body)
    );
  }

  /** Path part for operation `getAllClients()` */
  static readonly GetAllClientsPath = '/api/app-users/client/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllClients()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllClients$Response(params?: GetAllClients$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AppUserDto>>> {
    return getAllClients(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllClients$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllClients(params?: GetAllClients$Params, context?: HttpContext): Observable<Array<AppUserDto>> {
    return this.getAllClients$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<AppUserDto>>): Array<AppUserDto> => r.body)
    );
  }

  /** Path part for operation `getUserByPhoneNumber()` */
  static readonly GetUserByPhoneNumberPath = '/api/app-users/by-phone/{phone}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getUserByPhoneNumber()` instead.
   *
   * This method doesn't expect any request body.
   */
  getUserByPhoneNumber$Response(params: GetUserByPhoneNumber$Params, context?: HttpContext): Observable<StrictHttpResponse<AppUserDto>> {
    return getUserByPhoneNumber(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getUserByPhoneNumber$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getUserByPhoneNumber(params: GetUserByPhoneNumber$Params, context?: HttpContext): Observable<AppUserDto> {
    return this.getUserByPhoneNumber$Response(params, context).pipe(
      map((r: StrictHttpResponse<AppUserDto>): AppUserDto => r.body)
    );
  }

  /** Path part for operation `getAllUsers()` */
  static readonly GetAllUsersPath = '/api/app-users/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllUsers()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllUsers$Response(params?: GetAllUsers$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AppUserDto>>> {
    return getAllUsers(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllUsers$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllUsers(params?: GetAllUsers$Params, context?: HttpContext): Observable<Array<AppUserDto>> {
    return this.getAllUsers$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<AppUserDto>>): Array<AppUserDto> => r.body)
    );
  }

  /** Path part for operation `getAllAdmins()` */
  static readonly GetAllAdminsPath = '/api/app-users/admin/all';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllAdmins()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllAdmins$Response(params?: GetAllAdmins$Params, context?: HttpContext): Observable<StrictHttpResponse<Array<AppUserDto>>> {
    return getAllAdmins(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllAdmins$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllAdmins(params?: GetAllAdmins$Params, context?: HttpContext): Observable<Array<AppUserDto>> {
    return this.getAllAdmins$Response(params, context).pipe(
      map((r: StrictHttpResponse<Array<AppUserDto>>): Array<AppUserDto> => r.body)
    );
  }

  /** Path part for operation `deleteUser()` */
  static readonly DeleteUserPath = '/api/app-users/delete/{userID}';

  /**
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteUser()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteUser$Response(params: DeleteUser$Params, context?: HttpContext): Observable<StrictHttpResponse<SuccessDto>> {
    return deleteUser(this.http, this.rootUrl, params, context);
  }

  /**
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteUser$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteUser(params: DeleteUser$Params, context?: HttpContext): Observable<SuccessDto> {
    return this.deleteUser$Response(params, context).pipe(
      map((r: StrictHttpResponse<SuccessDto>): SuccessDto => r.body)
    );
  }

}
