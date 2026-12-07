import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { PRODUCTS_API } from '../../core/api.config';
import { Product, ProductsResponse } from './product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);

  getAll(): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${PRODUCTS_API}/products?limit=40`)
      .pipe(map((res) => res.products));
  }
}
