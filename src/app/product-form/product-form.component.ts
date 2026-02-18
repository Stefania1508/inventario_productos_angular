import { Component, EventEmitter, Output } from '@angular/core';

interface ProductPayload {
  name: string;
  price: number;
}

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})

export class ProductFormComponent {

  @Output() productCreated = new EventEmitter<ProductPayload>();

  name = '';
  price: number | null = null;
  touched = false;

  add() {
    this.touched = true;

    if (!this.name.trim() || !this.price || this.price <= 0) {
      return;
    }

    this.productCreated.emit({
      name: this.name.trim(),
      price: this.price
    });

    this.name = '';
    this.price = null;
    this.touched = false;
  }

}
