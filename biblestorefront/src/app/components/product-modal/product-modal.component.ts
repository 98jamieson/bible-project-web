
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  HostListener
} from '@angular/core';

import { NgIf, NgForOf, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductDetails } from '../../models/productdetails';
import { Product } from '../../models/product';
import { OnDestroy } from '@angular/core';
import { environment } from '../../../environments/environment'



@Component({
  selector: 'app-product-modal',
  imports: [NgIf, NgForOf, DecimalPipe],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.css'
})
export class ProductModalComponent implements OnInit, OnDestroy {

  @Input() items!: Product;
  @Output() close = new EventEmitter<void>();

  private productService = inject(ProductService);

  productSelected: ProductDetails | null = null;

  activeImageUrl = '';
  currentImageIndex = 0;

  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.activeImageUrl = this.items?.productImageUrl ?? '';
    this.loadProduct();
  }


  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  loadProduct(): void {
    if (!this.items?.productId) {
      this.isLoading = false;
      this.errorMessage = 'Producto no válido';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.productService.getProduct(this.items.productId)
      .subscribe({
        next: (data: ProductDetails) => {

          // Ensure productImages is an array
          const images = Array.isArray(data.productImages)
            ? data.productImages.filter(
              (url): url is string =>
                typeof url === 'string' && url.trim().length > 0
            )
            : [];

          // Use card image if the API has no gallery images
          if (images.length === 0 && this.items.productImageUrl) {
            images.push(this.items.productImageUrl);
          }

          this.productSelected = {
            ...data,
            productImages: images
          };

          this.currentImageIndex = 0;
          this.activeImageUrl = images[0] ?? '';

          console.log('Product images:', images);

          this.isLoading = false;
        },

        error: (err) => {
          console.error('Error loading product:', err);
          this.errorMessage = 'No se pudieron cargar los detalles';
          this.isLoading = false;
        }
      });
  }

  selectImage(index: number): void {
    const images = this.productSelected?.productImages ?? [];

    if (index < 0 || index >= images.length) return;

    this.currentImageIndex = index;
    this.activeImageUrl = images[index];
  }

  nextImage(): void {
    const images = this.productSelected?.productImages ?? [];

    if (images.length <= 1) return;

    this.selectImage(
      (this.currentImageIndex + 1) % images.length
    );
  }

  previousImage(): void {
    const images = this.productSelected?.productImages ?? [];

    if (images.length <= 1) return;

    this.selectImage(
      (this.currentImageIndex - 1 + images.length)
      % images.length
    );
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeModal();
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    this.nextImage();
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    this.previousImage();
  }

  closeModal(): void {
    this.close.emit();
  }



  openWhatsApp(): void {

    const phone = environment.whatsappNumber;

    // Validate phone number (Guatemala)
    if (!/^502\d{8}$/.test(phone)) {
      console.error('Invalid WhatsApp number');
      return;
    }

    // Validate product availability
    if (!this.items || this.items.productStock <= 0) {
      return;
    }

    // Create message
    const message =
      `Hola, estoy interesado en el siguiente producto:\n\n` +
      `Producto: ${this.items.productName}\n` +
      `Código: ${this.items.productId}\n` +
      `Precio: Q${this.items.productPrice.toFixed(2)}\n\n` +
      `¿Podrían brindarme más información?`;

    // Build secure URL
    const url = new URL(`https://wa.me/${phone}`);

    url.searchParams.set('text', message);

    // Open WhatsApp securely
    window.open(
      url.toString(),
      '_blank',
      'noopener,noreferrer'
    );
  }



}
