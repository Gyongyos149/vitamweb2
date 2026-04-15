import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
private apiUrl = environment.apiHost;;

  login(user: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, user);
  }

  loginSuccess() {
    console.log("Sikeres belépés!");
  }
}
