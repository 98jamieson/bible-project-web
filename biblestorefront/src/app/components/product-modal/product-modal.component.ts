import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductDetails } from '../../models/productdetails';
import { Product } from '../../models/product';
import { NgIf, NgForOf } from '@angular/common';

@Component({
  selector: 'app-product-modal',
  imports: [NgIf, NgForOf],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.css'
})
export class ProductModalComponent implements OnInit {

  @Input() items: any;
  @Output() close = new EventEmitter<void>();

  private errorMessage = '';
  private productService = inject(ProductService)

  productSelected: any;
  productlist: ProductDetails[] = [];
  activeImageUrl: string = '';
  currentImageIndex: number = 0;



  ngOnInit(): void {
    this.productSelected = this.items;
    this.activeImageUrl = this.items?.productImageUrl;




    this.productService.getProduct(this.productSelected.productId)
      .subscribe({
        next: (data) => {
          this.productlist = data;

          if (this.productlist.length > 0) {
            this.selectImage(0);
          }
        },
        error: (err) => {
          console.error('Error loading product images:', err);
        }
      });

  }

  // selectImage(imageUrl: string) {
  //   this.activeImageUrl = imageUrl;
  // }

  selectImage(index: number): void {
    if (index < 0 || index >= this.productlist.length) {
      return;
    }

    this.currentImageIndex = index;
    this.activeImageUrl =
      this.productlist[index].productImageUrl;
  }


  nextImage(): void {
    if (this.productlist.length === 0) return;

    const nextIndex =
      (this.currentImageIndex + 1) % this.productlist.length;

    this.selectImage(nextIndex);
  }

  previousImage(): void {
    if (this.productlist.length === 0) return;

    const previousIndex =
      (this.currentImageIndex - 1 + this.productlist.length)
      % this.productlist.length;

    this.selectImage(previousIndex);
  }

  closeModal() {
    this.close.emit();
  }


}
