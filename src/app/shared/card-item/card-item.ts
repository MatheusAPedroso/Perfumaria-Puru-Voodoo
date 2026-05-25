import { Component, Input } from  '@angular/core' ;
 import { MatButtonModule } from  '@angular/material/button' ;
 import { MatCardModule } from  '@angular/material/card' ;
 import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
 import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
 import { Perfume } from '../../services/types/types';
 import { CartService } from '../../services/cartService';
 import { AuthService } from '../../services/authService';
 import { CartItem } from '../../types/cart-item';
@Component({
  standalone: true,
  selector: 'app-card-item',
  imports: [MatCardModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './card-item.html',
  styleUrl: './card-item.css'
})
export class CardItem {
  @Input() imageUrl: string = '';
  @Input() perfume: Perfume = {} as Perfume;
  
  constructor(
    private sanitizer: DomSanitizer,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) {}
  
  getSafeUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  adicionarAoCarrinho(): void {
    if (!this.perfume.id) {
      console.error('Produto sem ID não pode ser adicionado ao carrinho', this.perfume);
      return;
    }

    const item: CartItem = {
      id: String(this.perfume.id),
      nome: this.perfume.nome,
      preco: Number(this.perfume.preco),
      imagem: this.perfume.imagem ?? this.imageUrl,
      quantidade: 1,
    };

    this.cartService.adicionarItem(item);
    if (this.authService.isUserAuthenticated()) {
      this.snackBar.open('Produto adicionado ao carrinho!', 'OK', {
        duration: 2500,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });
    }
  }
}
