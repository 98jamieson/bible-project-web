import { Component, Output, EventEmitter } from '@angular/core';
import { ProductFilters } from '../../services/product.service';

@Component({
  selector: 'app-filters-sidebar',
  imports: [],
  templateUrl: './filters-sidebar.component.html',
  styleUrl: './filters-sidebar.component.css'
})
export class FiltersSidebarComponent {


  @Output() filtersChange = new EventEmitter<ProductFilters>();

  filters: ProductFilters = {};

  // Search by product name
  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.filters = {
      ...this.filters,
      name: input.value
    };

    this.emitFilters();
  }

  // Filter by category
  onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.filters = {
      ...this.filters,
      categoryId: select.value
        ? Number(select.value)
        : undefined
    };

    this.emitFilters();
  }

  // Sort products
  onSortChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.filters = {
      ...this.filters,
      sortBy: select.value || undefined
    };

    this.emitFilters();
  }

  // Emit updated filters to parent
  private emitFilters(): void {
    this.filtersChange.emit({ ...this.filters });
  }
}
