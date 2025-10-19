import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
  imports: [CommonModule, MatCardModule, MatButtonModule],
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }

  removeItem(toyId: number) {
    this.cartService.removeItem(toyId);
    this.refresh();
  }

  clearCart() {
    this.cartService.clearCart();
    this.refresh();
  }

  refresh() {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }
}
