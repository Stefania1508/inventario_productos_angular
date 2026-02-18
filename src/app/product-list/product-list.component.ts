import { Component, Input, Output, EventEmitter } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})

export class ProductListComponent {

  @Input() products: Product[] = [];
  @Output() deleteRequested = new EventEmitter<number>();

  delete(id: number) {
    this.deleteRequested.emit(id);
  }

}
