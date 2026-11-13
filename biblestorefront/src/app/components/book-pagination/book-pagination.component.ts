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


  searchText: string = '';

  onSearchChange(value: string): void {
    this.searchText = value;
  }


  filters: ProductFilters = {};

  currentPage = 1;
  pageSize = 8;
  totalProducts = 0;

  get totalPages(): number {
    return Math.ceil(this.totalProducts / this.pageSize);
  }

  get pages(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, i) => i + 1
    );
  }

  onFiltersChange(filters: ProductFilters): void {
    this.filters = { ...filters };
    this.currentPage = 1;
  }

  onTotalProductsChange(total: number): void {
    this.totalProducts = total;
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }

  }

  previousPage(): void {
    this.changePage(this.currentPage - 1);
  }

  nextPage(): void {
    this.changePage(this.currentPage + 1);
  }




}
