import { Injectable, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductDetails } from '../models/productdetails';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ProductFilter } from '../models/ProductFilter';

import { environment } from '../../environments/environment';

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



  constructor() {
    console.log('Environment API:', environment.apiUrl);
    console.log('Product API:', this.apiUrl);
  }
  // private apiUrl = 'https://localhost:7141/api/product';

  private apiUrl = `${environment.apiUrl}/Product`;


  // getProduct(id: number): Observable<ProductDetails[]> {
  //   return this.http.get<ProductDetails[]>(
  //     `${this.apiUrl}/${id}`
  //   );
  // }

  getProduct(id: number): Observable<ProductDetails> {
    return this.http.get<ProductDetails>(
      `${this.apiUrl}/${id}`
    );
  }

  getProducts(filters: ProductFilters = {}): Observable<Product[]> {

    let params = new HttpParams();

    if (filters.name?.trim()) {
      params = params.set('Name', filters.name.trim());
    }

    if (filters.categoryId != null) {
      params = params.set('CategoryId', filters.categoryId);
    }

    if (filters.minPrice != null) {
      params = params.set('MinPrice', filters.minPrice);
    }

    if (filters.maxPrice != null) {
      params = params.set('MaxPrice', filters.maxPrice);
    }

    if (filters.sortBy != null) {
      params = params.set('SortBy', filters.sortBy);
    }

    return this.http.get<Product[]>(this.apiUrl + '/getall', { params });
  }







}
















