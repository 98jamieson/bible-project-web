import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookPaginationComponent } from './book-pagination.component';

describe('BookPaginationComponent', () => {
  let component: BookPaginationComponent;
  let fixture: ComponentFixture<BookPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookPaginationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookPaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
