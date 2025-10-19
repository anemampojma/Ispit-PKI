import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Toy } from '../models/toy.model';

export interface CartItem {
  toy: Toy;
  quantity: number;
  status: 'rezervisano';
  addedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: CartItem[] = [];
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  private saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  private loadFromLocalStorage() {
    const data = localStorage.getItem('cart');
    if (data) this.items = JSON.parse(data);
    this.itemsSubject.next(this.items);
  }

  addToCart(toy: Toy) {
    const existing = this.items.find((i) => i.toy.id === toy.id);
    if (!existing) {
      this.items.push({
        toy,
        quantity: 1,
        status: 'rezervisano',
        addedAt: new Date().toISOString(),
      });
    }
    this.saveToLocalStorage();
    this.itemsSubject.next(this.items);
  }

  removeItem(toyId: number) {
    this.items = this.items.filter((i) => i.toy.id !== toyId);
    this.saveToLocalStorage();
    this.itemsSubject.next(this.items);
  }

  clearCart() {
    this.items = [];
    this.saveToLocalStorage();
    this.itemsSubject.next(this.items);
  }

  getItems() {
    return this.items;
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.toy.price * i.quantity, 0);
  }
}
