import { Injectable, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductDetails } from '../models/productdetails';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';


export interface ProductFilters {
  name?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
}

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7141/api/product';
  private apiUrl2 = 'https://localhost:7141/api/product/'

  getProducts(_filters: ProductFilters): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);

  }

  getProduct(n: number): Observable<ProductDetails[]> {
    return this.http.get<ProductDetails[]>(this.apiUrl2 + n);


  }



  getProductsf(filters: ProductFilters = {}): Observable<Product[]> {

    let params = new HttpParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined &&
        value !== null &&
        value !== '') {

        params = params.set(key, String(value));
      }
    });

    return this.http.get<Product[]>(
      `${this.apiUrl}`,
      { params }
    );
  }















}
