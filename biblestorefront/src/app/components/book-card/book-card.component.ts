import { Component, EventEmitter, Input, OnInit, Output, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';





@Component({
  selector: 'app-book-card',
  imports: [CommonModule],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.css'
})
export class BookCardComponent implements OnInit {

  @Input() items: any;
  @Output() openModal = new EventEmitter<any>();

  onImageClick() {
    this.openModal.emit(this.items);
  }


  ngOnInit(): void {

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
