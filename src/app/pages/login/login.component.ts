import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  senha = '';
  erro = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Se já estiver autenticado, redireciona
    if (this.authService.isAuthenticated()) {
      this.redirecionarPorRole();
    }
  }

  // Método chamado pelo formulário
  login() {
    // Validações
    if (!this.email || !this.senha) {
      this.erro = 'Preencha todos os campos';
      return;
    }

    if (!this.email.includes('@')) {
      this.erro = 'Email inválido';
      return;
    }

    this.loading = true;
    this.erro = '';

    // Simula um delay
    setTimeout(() => {
      try {
        // Faz o login
        const user = this.authService.login(this.email, this.senha);
        
        console.log('🎉 Login bem-sucedido:', user);
        
        // Redireciona baseado no role
        this.redirecionarPorRole();
      } catch (error) {
        console.error('Erro no login:', error);
        this.erro = 'Erro ao fazer login';
        this.loading = false;
      }
    }, 500);
  }

  // Redireciona baseado no role do usuário
  private redirecionarPorRole() {
    const role = this.authService.getUserRole();
    
    console.log('🔀 Redirecionando baseado no role:', role);
    
    switch (role) {
      case 'ADMIN':
        this.router.navigate(['/dashboard']);
        break;
      case 'TECNICO':
        this.router.navigate(['/execucao-os']);
        break;
      case 'OPERADOR':
        this.router.navigate(['/abrir-os']);
        break;
      default:
        this.router.navigate(['/login']);
    }
  }

  // Limpa mensagem de erro ao digitar
  limparErro() {
    this.erro = '';
  }
}
