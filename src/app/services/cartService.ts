import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../types/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private itens: CartItem[] = [];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  constructor() {
    this.carregarCarrinho();
  }

  private atualizarCarrinho() {
    localStorage.setItem('cart', JSON.stringify(this.itens));
    this.cartSubject.next(this.itens);
  }

  private carregarCarrinho() {
    const dados = localStorage.getItem('cart');

    if (dados) {
      this.itens = JSON.parse(dados);
      this.cartSubject.next(this.itens);
    }
  }

  adicionarItem(produto: CartItem) {

    const itemExistente = this.itens.find(
      item => String(item.id) === String(produto.id)
    );

    if (itemExistente) {
      itemExistente.quantidade++;
    } else {
      this.itens.push({
        ...produto,
        quantidade: 1
      });
    }

    this.atualizarCarrinho();
  }

  removerItem(id: number | string) {
    this.itens = this.itens.filter(item => String(item.id) !== String(id));
    this.atualizarCarrinho();
  }

  aumentarQuantidade(id: number | string) {
    const item = this.itens.find(i => String(i.id) === String(id));

    if (item) {
      item.quantidade++;
      this.atualizarCarrinho();
    }
  }

  diminuirQuantidade(id: number | string) {
    const item = this.itens.find(i => String(i.id) === String(id));

    if (item && item.quantidade > 1) {
      item.quantidade--;
    } else {
      this.removerItem(id);
    }

    this.atualizarCarrinho();
  }

  limparCarrinho() {
    this.itens = [];
    this.atualizarCarrinho();
  }

  getTotal(): number {
    return this.itens.reduce((total, item) => {
      return total + (item.preco * item.quantidade);
    }, 0);
  }
}