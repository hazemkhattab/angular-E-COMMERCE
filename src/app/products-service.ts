import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iproduct } from '../app/models/iproduct';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private baseUrl = "https://dummyjson.com/products";
  readonly categories = ['beauty', 'fragrances', 'furniture', 'groceries'];

  constructor(private http: HttpClient) { }

  //get all products with total count
  getAllProducts(): Observable<any> {
    // Get all products by setting a high limit
    return this.http.get<any>(`${this.baseUrl}?limit=100`);
  };

  //  Get Post By Id
  getProductById(id: number): Observable<Iproduct> {
    return this.http.get<Iproduct>(`${this.baseUrl}/${id}`);
  };

  // Get products by category (all products in category)
  getProductsByCategory(category: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/category/${category}?limit=100`);
  };

}
