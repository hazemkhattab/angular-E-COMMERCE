import { Component, inject, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../products-service';
import { Iproduct } from '../../models/iproduct';
// import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HoverBgDirective } from '../../hover-bg';
// import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart.service';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterLink, HoverBgDirective],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, AfterViewInit {
  ProductsService = inject(ProductsService);
  cartService = inject(CartService);
  products: Iproduct[] = [];
  filteredProducts: Iproduct[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  searchQuery: string = '';

  // Pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 16;
  totalItems: number = 0;
  totalPages: number = 0;

  ngAfterViewInit() {
  }

  ngOnInit(): void {
    this.filteredProducts = [];
    this.loadProducts();
    this.categories = this.ProductsService.categories;
  }

  loadProducts() {
    if (this.selectedCategory) {
      this.ProductsService.getProductsByCategory(this.selectedCategory)
        .subscribe((res: any) => {
          this.products = res.products;
          this.applySearch();
          console.log(`Loaded ${this.products.length} products for category: ${this.selectedCategory}`);
        });
    } else {
      this.ProductsService.getAllProducts()
        .subscribe((res: any) => {
          this.products = res.products;
          this.applySearch();
          console.log(`Loaded ${this.products.length} total products`);
        });
    }
  }

  applySearch() {
    if (!this.searchQuery.trim()) {
      this.filteredProducts = this.products;
    } else {
      const search = this.searchQuery.toLowerCase().trim();
      this.filteredProducts = this.products.filter(product =>
        product.title.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
      );
    }
    this.currentPage = 1;
    this.updatePagination();
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.applySearch();
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.currentPage = 1;
    this.loadProducts();
  }

  clearFilter() {
    this.selectedCategory = '';
    this.currentPage = 1;
    this.loadProducts();
  }

  updatePagination() {
    this.totalItems = this.filteredProducts.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
  }

  get paginatedProducts(): Iproduct[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredProducts.slice(startIndex, endIndex);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  addToCart(product: Iproduct) {
    this.cartService.addToCart(product);
  }
}
