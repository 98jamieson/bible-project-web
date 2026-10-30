import { Component, OnInit, inject } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { ProductModalComponent } from '../product-modal/product-modal.component';
import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-book-grid',
  imports: [BookCardComponent, CommonModule, ProductModalComponent],
  templateUrl: './book-grid.component.html',
  styleUrl: './book-grid.component.css'
})
export class BookGridComponent implements OnInit {




  private productService = inject(ProductService)

  listOfProducts: Product[] = [];
  errorMessage = '';



  selectedProduct: Product | null = null;
  isModalOpen = false;





  showProductModal(product: Product) {
    console.log('Book received:', product);
    this.selectedProduct = product;


  }

  closeModal(): void {
    this.selectedProduct = null;

  }


  ngOnInit(): void {
    this.productService.getProducts().subscribe({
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
