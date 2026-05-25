import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/authService';

@Component({
  standalone: true,
  selector: 'app-admin-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})
export class AdminLogin {

  login: string = ""
  senha: string = ""

  constructor(private authService: AuthService, private router: Router) { }

  onLoginAdmin(): void {
    if (this.login.trim() !== "" && this.senha.trim() !== "") {
      if (this.authService.loginAdmin(this.login, this.senha)) {
        // Login bem-sucedido
        this.router.navigate(['/perfumes/incluir']);
      } else {
        alert("Login ou senha inválidos!");
      }
    } else {
      alert("Por favor, preencha todos os campos!");
    }
  }
}
