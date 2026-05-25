import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/authService';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  constructor(private router: Router, public authService: AuthService) {}

  irParaCadastro(): void {
    this.router.navigate(['/cadastro']);
  }

  irParaCarrinho(): void {
    this.router.navigate(['/carrinho']);
  }

  logout(): void {
    if (this.authService.isAdminAuthenticated()) {
      this.authService.logoutAdmin();
    } else {
      this.authService.logoutUser();
    }
    this.router.navigate(['/']);
  }
}
