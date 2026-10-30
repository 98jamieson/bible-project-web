import { Component } from '@angular/core';
import { BookGridComponent } from '../book-grid/book-grid.component';
import { FiltersSidebarComponent } from '../filters-sidebar/filters-sidebar.component';

@Component({
  selector: 'app-book-pagination',
  imports: [BookGridComponent, FiltersSidebarComponent],
  templateUrl: './book-pagination.component.html',
  styleUrl: './book-pagination.component.css'
})
export class BookPaginationComponent {

}
