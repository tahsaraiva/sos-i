import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service'; // <-- importar AuthService

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex justify-center items-center h-screen">
      <form class="bg-white p-6 rounded shadow-md w-80" (ngSubmit)="login()">
        <h1 class="text-xl font-bold mb-4">Login</h1>
        <input type="email" [(ngModel)]="email" name="email" placeholder="Email" class="w-full mb-3 p-2 border rounded" />
        <input type="password" [(ngModel)]="senha" name="senha" placeholder="Senha" class="w-full mb-3 p-2 border rounded" />
        <button class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Entrar</button>
      </form>
    </div>
  `
})
export class LoginComponent {
  email = '';
  senha = '';

  constructor(private router: Router, private authService: AuthService) {} // <-- injetar AuthService

  login() {
    if (!this.email || !this.senha) return;

    const user = this.authService.login(this.email, this.senha);

    // Redireciona conforme o papel
    if (user.role === 'ADMIN') this.router.navigate(['/dashboard']);
    else if (user.role === 'TECNICO') this.router.navigate(['/minhas-os']);
    else this.router.navigate(['/abrir-os']);
  }
}
