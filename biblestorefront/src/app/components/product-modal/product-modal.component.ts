import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-modal',
  imports: [],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.css'
})
export class ProductModalComponent {

  @Input() items: any;

  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }




}
