import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';


@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})


export class ProductsComponent implements OnInit {

  private productService = inject(ProductService)

  listOfProducts: Product[] = [];
  errorMessage = '';

  ngOnInit(): void {
    this.productService.getProductsf().subscribe({
      next: (data) => {
        this.listOfProducts = data;
        console.log(data);
        console.log(this.listOfProducts)
        console.log(this.listOfProducts[0].productName)
      },

      error: (error) => {
        console.error('API error:', error);
        this.errorMessage = 'Could not load weather data.';
      }

    })






  }




}
