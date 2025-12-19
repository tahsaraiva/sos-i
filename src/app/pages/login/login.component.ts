import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex justify-center items-center h-screen bg-gray-100">
      <form class="bg-white p-6 rounded shadow-md w-80" (ngSubmit)="login()">
        <h1 class="text-2xl font-bold mb-4 text-center">Login</h1>

        <label class="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          [(ngModel)]="email"
          name="email"
          placeholder="Digite seu email"
          class="w-full mb-3 p-2 border rounded"
        />

        <label class="block mb-2 font-semibold">Senha</label>
        <input
          type="password"
          [(ngModel)]="senha"
          name="senha"
          placeholder="Digite sua senha"
          class="w-full mb-4 p-2 border rounded"
        />

        <button
          type="submit"
          class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Entrar
        </button>
      </form>
    </div>
  `,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  senha = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (!this.email || !this.senha) {
      return alert('Preencha todos os campos!');
    }

    const user = this.authService.login(this.email, this.senha);

    // Redireciona conforme o papel do usuário
    if (user.role === 'ADMIN') this.router.navigate(['/lista-os']);
    else if (user.role === 'TECNICO') this.router.navigate(['/minhas-os']);
    else this.router.navigate(['/abrir-os']);
  }
}
