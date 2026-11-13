import { Component } from '@angular/core';
import { BookGridComponent } from '../book-grid/book-grid.component';
import { FiltersSidebarComponent } from '../filters-sidebar/filters-sidebar.component';
import { ProductFilters } from '../../services/product.service';
import { CommonModule, NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-book-pagination',
  imports: [BookGridComponent, FiltersSidebarComponent, CommonModule],
  templateUrl: './book-pagination.component.html',
  styleUrl: './book-pagination.component.css'
})
export class BookPaginationComponent {


  currentFilters: ProductFilters = {};

  onFiltersChanged(filters: ProductFilters): void {
    this.currentFilters = filters;
  }



}
