import { Component, Output, EventEmitter } from '@angular/core';
import { ProductFilters } from '../../services/product.service';

@Component({
  selector: 'app-filters-sidebar',
  imports: [],
  templateUrl: './filters-sidebar.component.html',
  styleUrl: './filters-sidebar.component.css'
})
export class FiltersSidebarComponent {

  @Output() filtersChanged = new EventEmitter<ProductFilters>();

  filters: ProductFilters = {
    name: '',
    categoryId: undefined,
    sortBy: 'name_asc'
  };

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.filters.name = input.value;
    this.emitFilters();
  }

  onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.filters.categoryId = select.value
      ? Number(select.value)
      : undefined;

    this.emitFilters();
  }

  onSortChange(event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.filters.sortBy = select.value;
    this.emitFilters();
  }

  emitFilters(): void {
    this.filtersChanged.emit({ ...this.filters });
  }
}
