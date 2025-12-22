import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  template: `
    <!-- NAVBAR -->
    <app-navbar></app-navbar>

    <!-- CONTEÚDO -->
    <div class="p-6 max-w-6xl mx-auto">

      <h1 class="text-2xl font-bold mb-6">
        Cadastro de Usuários
      </h1>

      <!-- Formulário -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <input
          [(ngModel)]="novoUsuario.nome"
          placeholder="Nome"
          class="border p-2 rounded">

        <input
          [(ngModel)]="novoUsuario.email"
          placeholder="Email"
          class="border p-2 rounded">

        <select
          [(ngModel)]="novoUsuario.role"
          class="border p-2 rounded">
          <option value="ADMIN">Administrador</option>
          <option value="TECNICO">Técnico</option>
          <option value="OPERADOR">Operador</option>
        </select>
      </div>

      <button
        (click)="cadastrarUsuario()"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mb-6">
        Cadastrar
      </button>

      <!-- Lista -->
      <div *ngIf="usuarios.length > 0">
        <h3 class="font-semibold mb-2">Usuários cadastrados</h3>

        <ul class="space-y-2">
          <li *ngFor="let u of usuarios" class="bg-white p-3 rounded border">
            <strong>{{ u.nome }}</strong> — {{ u.email }}
            <span class="text-gray-500 ml-2">({{ u.role }})</span>
          </li>
        </ul>
      </div>

      <p *ngIf="usuarios.length === 0" class="text-gray-500">
        Nenhum usuário cadastrado.
      </p>

    </div>
  `
})
export class UsuariosComponent {

  usuarios: any[] = [];

  novoUsuario = {
    nome: '',
    email: '',
    role: 'TECNICO'
  };

  constructor() {
    this.carregarUsuarios();
  }

  cadastrarUsuario(): void {
    if (!this.novoUsuario.nome || !this.novoUsuario.email) {
      alert('Preencha todos os campos');
      return;
    }

    this.usuarios.push({ ...this.novoUsuario });
    localStorage.setItem('usuarios_mock', JSON.stringify(this.usuarios));

    this.novoUsuario = {
      nome: '',
      email: '',
      role: 'TECNICO'
    };
  }

  carregarUsuarios(): void {
    const dados = localStorage.getItem('usuarios_mock');
    this.usuarios = dados ? JSON.parse(dados) : [];
  }
}
