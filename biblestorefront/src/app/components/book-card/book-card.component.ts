import { Component, EventEmitter, Input, OnInit, Output, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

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


}
