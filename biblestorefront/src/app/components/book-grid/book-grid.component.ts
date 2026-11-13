import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { ProductFilters, ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { ProductModalComponent } from '../product-modal/product-modal.component';



@Component({
  selector: 'app-book-grid',
  imports: [BookCardComponent, CommonModule, ProductModalComponent],
  templateUrl: './book-grid.component.html',
  styleUrl: './book-grid.component.css'
})
export class BookGridComponent implements OnInit {


  @Input() searchText: string = '';
  @Input() filters: ProductFilters = {};
  @Input() currentPage = 1;
  @Input() pageSize = 8;
  @Output() totalProductsChange = new EventEmitter<number>();



  private productService = inject(ProductService)

  listOfProducts: Product[] = [];
  errorMessage = '';
  selectedProduct: Product | null = null;
  isModalOpen = false;





  showProductModal(product: Product) {
    this.selectedProduct = product;


  }

  closeModal(): void {
    this.selectedProduct = null;

  }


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


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filters'] && !changes['filters'].firstChange) {
      this.loadProducts();
    }
  }

  loadProducts(): void {

    this.productService.getProducts(this.filters).subscribe({
      next: (data) => {
        this.listOfProducts = data;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('API error:', error);
        this.errorMessage = 'Could not load products.';
      }
    });
  }

  get filteredProducts(): Product[] {

    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      return this.listOfProducts;
    }

    return this.listOfProducts.filter(product =>
      product.productName?.toLowerCase().includes(search)
    );
  }










}
