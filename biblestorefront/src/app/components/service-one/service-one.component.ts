import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { ProductsComponent } from '../products/products.component';



@Component({
  selector: 'app-service-one',
  imports: [CommonModule, ProductsComponent],
  templateUrl: './service-one.component.html',
  styleUrl: './service-one.component.css'
})


export class ServiceOneComponent implements OnInit {
  // private weatherService = inject(ProductService);


  ngOnInit(): void {

  }

  // forecasts: Product[] = [];
  // errorMessage = '';

  // ngOnInit(): void {
  //   this.weatherService.getProducts().subscribe({
  //     next: (data) => {
  //       this.forecasts = data;
  //       console.log(data)
  //     },



  //     error: (error) => {
  //       console.error('API error:', error);
  //       this.errorMessage = 'Could not load weather data.';
  //     }
  //   });
  // }
}
