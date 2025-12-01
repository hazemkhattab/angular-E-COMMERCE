import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../products-service';
import { Iproduct } from '../../models/iproduct';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HoverBgDirective } from '../../hover-bg';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart.service';



@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule, RouterLink, HoverBgDirective],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Product implements OnInit {
  ProductsService = inject(ProductsService);
  cartService = inject(CartService);
  products: Iproduct[] = [];
  
  ngOnInit(): void {
    this.ProductsService.getAllProducts().subscribe((res: any) =>(this.products = res.products));
  }

  addToCart(product: Iproduct) {
    this.cartService.addToCart(product);
  }
}