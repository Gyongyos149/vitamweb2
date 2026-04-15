// Készítette: Szücs Gyöngyi, Csoport: SzoftII-E, Dátum: 2026-04-15
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BaseService {
  
  private http = inject(HttpClient);
  
 private apiUrl = environment.apiHost;;

  constructor() { }
  getProducts() {
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  }
}
