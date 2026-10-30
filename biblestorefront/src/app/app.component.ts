import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServiceOneComponent } from './components/service-one/service-one.component';
import { BookPaginationComponent } from './components/book-pagination/book-pagination.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookPaginationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'biblestorefront';
}
