import { Injectable, inject } from '@angular/core';
import { Product } from '../models/product';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7141/api/product';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);

  }














}
