import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  products: Product[] = [];
  private nextId = 1;

    addProduct(productData: Omit<Product, 'id'>) {
    const newProduct: Product = {
      id: this.nextId++,
      name: productData.name,
      price: productData.price
    };
    this.products = [newProduct, ...this.products];
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  get totalProducts(): number {
    return this.products.length;
  }

  get totalPrice(): number {
    return this.products.reduce((acc, p) => acc + p.price, 0);
  }
}
