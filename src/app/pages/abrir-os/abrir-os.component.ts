import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ChangeDetectorRef } from '@angular/core';

interface NovaOS {
  titulo: string;
  descricao: string;
  cliente: string;
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente';
  categoria: string;
}

@Component({
  selector: 'app-abrir-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './abrir-os.component.html',
  styleUrls: ['./abrir-os.component.css']
})
export class AbrirOsComponent {
  operadorEmail: string = '';
  
  novaOS: NovaOS = {
    titulo: '',
    descricao: '',
    cliente: '',
    prioridade: 'media',
    categoria: ''
  };

  categorias = [
    'Hardware',
    'Software',
    'Rede',
    'Infraestrutura',
    'Suporte',
    'Manutenção',
    'Instalação',
    'Outros'
  ];

  sucesso = false;
  erro = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.operadorEmail = this.authService.getUserEmail();
  }

  abrirOS(): void {
    // Validações
    if (!this.novaOS.titulo || !this.novaOS.descricao || !this.novaOS.cliente || !this.novaOS.categoria) {
      this.erro = 'Preencha todos os campos obrigatórios';
      setTimeout(() => this.erro = '', 5000);
      return;
    }

    this.loading = true;
    this.erro = '';
    this.sucesso = true;
    this.cdr.detectChanges();

    // Simula envio para API
    setTimeout(() => {
      try {
        console.log('🎉 OS aberta com sucesso:', {
          ...this.novaOS,
          id: Math.random().toString(36).substr(2, 9),
          dataAbertura: new Date(),
          status: 'aberta',
          operador: this.operadorEmail
        });
        
        this.loading = false;
        this.sucesso = true;

        // Limpa o formulário após 3 segundos
        setTimeout(() => {
          this.limparFormulario();
          this.sucesso = false;
        }, 3000);

      } catch (error) {
        console.error('Erro ao criar OS:', error);
        this.loading = false;
        this.erro = 'Erro ao criar OS. Tente novamente.';
      }
    }, 800);
  }

  limparFormulario(): void {
    this.novaOS = {
      titulo: '',
      descricao: '',
      cliente: '',
      prioridade: 'media',
      categoria: ''
    };
  }

  logout(): void {
    if (confirm('Deseja realmente sair?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}
