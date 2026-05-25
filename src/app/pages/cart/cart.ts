import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../services/cartService';
import { CartItem } from '../../types/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  itens: CartItem[] = [];

  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {

    this.cartService.cart$.subscribe(itens => {
      this.itens = itens;
      this.total = this.cartService.getTotal();
    });

  }

  remover(id: number | string) {
    this.cartService.removerItem(id);
  }

  aumentar(id: number | string) {
    this.cartService.aumentarQuantidade(id);
  }

  diminuir(id: number | string) {
    this.cartService.diminuirQuantidade(id);
  }

  limparCarrinho() {
    this.cartService.limparCarrinho();
  }

}