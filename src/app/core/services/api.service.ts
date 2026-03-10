
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiBaseUrl; // e.g., "http://localhost:8080/api"

  constructor(private http: HttpClient) {}

  
  private url(path: string): string {
    return `${this.baseUrl}${path}`;
  }

  private toParams(params?: Record<string, any>): HttpParams | undefined {
    if (!params) return undefined;
    let hp = new HttpParams();
    Object.keys(params).forEach(key => {
      const val = params[key];
      if (val !== null && val !== undefined && val !== '') {
        hp = hp.set(key, String(val));
      }
    });
    return hp;
  }

 
  get<T>(
    path: string,
    params?: Record<string, any>,
    options: {
      headers?: HttpHeaders | { [header: string]: string | string[] };
      withCredentials?: boolean;
    } = {}
  ): Observable<T> {
    return this.http.get<T>(this.url(path), {
      ...options,
      params: this.toParams(params),
      observe: 'body',
      responseType: 'json'
    });
  }

  
  post<T>(
    path: string,
    body: any,
    options: {
      headers?: HttpHeaders | { [header: string]: string | string[] };
      withCredentials?: boolean;
    } = {}
  ): Observable<T> {
    return this.http.post<T>(this.url(path), body, {
      ...options,
      observe: 'body',
      responseType: 'json'
    });
  }

 
  put<T>(
    path: string,
    body: any,
    options: {
      headers?: HttpHeaders | { [header: string]: string | string[] };
      withCredentials?: boolean;
    } = {}
  ): Observable<T> {
    return this.http.put<T>(this.url(path), body, {
      ...options,
      observe: 'body',
      responseType: 'json'
    });
  }

  
  delete<T>(
    path: string,
    options: {
      headers?: HttpHeaders | { [header: string]: string | string[] };
      withCredentials?: boolean;
    } = {}
  ): Observable<T> {
    return this.http.delete<T>(this.url(path), {
      ...options,
      observe: 'body',
      responseType: 'json'
    });
  }
}
