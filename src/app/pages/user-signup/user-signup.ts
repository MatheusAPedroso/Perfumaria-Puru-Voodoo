import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/authService';

@Component({
  standalone: true,
  selector: 'app-user-signup',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './user-signup.html',
  styleUrl: './user-signup.css',
})
export class UserSignup {
  usuario: any = {
    nome: '',
    email: '',
    senha: ''
  };
  usuarioConfirmaSenha: string = '';

  constructor(private router: Router, private authService: AuthService) { }

  cadastrar(): void {
    if (!this.usuario.nome.trim() || !this.usuario.email.trim() || !this.usuario.senha.trim()) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    if (this.usuario.senha !== this.usuarioConfirmaSenha) {
      alert('As senhas não correspondem!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]/;
    if (!emailRegex.test(this.usuario.email)) {
      alert('Por favor, digite um email válido!');
      return;
    }

    this.authService.registerUser({
      nome: this.usuario.nome.trim(),
      email: this.usuario.email.trim(),
      senha: this.usuario.senha.trim(),
    });

    alert('Conta criada com sucesso! Você será redirecionado para o login.');
    this.router.navigate(['/perfumes/login']);
  }
}
