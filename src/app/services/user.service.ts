import { Injectable } from '@angular/core';
import { environment } from '../environments/environments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { signupUserRequest } from '../interfaces/user/signupUserRequest';
import { signupUserResponse } from '../interfaces/user/signupUserResponse';
import { AuthRequest } from '../interfaces/user/Auth/AuthRequest';
import { AuthResponse } from '../interfaces/user/Auth/AuthResponse';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  API_URL = environment.API_URL;
  constructor(private http: HttpClient) {}

  signupUser(requestData: signupUserRequest): Observable<signupUserResponse> {
    return this.http.post<signupUserResponse>(
      `${this.API_URL}/user`,
      requestData
    );
  }

  authUser(requestData: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth`, requestData);
  }
}
