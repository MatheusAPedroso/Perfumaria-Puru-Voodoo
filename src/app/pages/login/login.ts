import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authService';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  login: string = ""
  senha: string = ""

  constructor(private router: Router, private authService: AuthService) {}

  onBotaoClicado(): void {
    if (!this.login.trim() || !this.senha.trim()) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const email = this.login.trim();
    const password = this.senha.trim();

    if (this.authService.loginUser(email, password)) {
      this.router.navigate(['/']);
      return;
    }

    alert('Dados inválidos. Se você é administrador use a página de login de admin.');
  }
}
