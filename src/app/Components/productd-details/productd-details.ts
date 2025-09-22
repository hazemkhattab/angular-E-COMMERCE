import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../products-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-productd-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FontAwesomeModule],
  templateUrl: './productd-details.html',
  styleUrl: './productd-details.css'
})
export class ProductdDetails implements OnInit {
  ProductDetails: any;

  ActivatedRoute = inject(ActivatedRoute)
  ProductsService = inject(ProductsService)

  ngOnInit(): void {
    const id = Number(this.ActivatedRoute.snapshot.paramMap.get('id'));
    this.ProductsService.getProductById(id).subscribe(data => {
      this.ProductDetails = data;
    });
  }
}
