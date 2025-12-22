import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

interface OrdemServico {
  id: string;
  titulo: string;
  descricao: string;
  cliente: string;
  status: 'aberta' | 'em_andamento' | 'concluida';
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente';
  dataAbertura: Date;
  dataInicio?: Date;
  dataConclusao?: Date;
}

@Component({
  selector: 'app-minhas-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './minhas-os.component.html',
  styleUrls: ['./minhas-os.component.css']
})
export class MinhasOsComponent implements OnInit {
  ordens: OrdemServico[] = [];
  tecnicoNome: string = '';
  filtroStatus: string = 'todas';
  
  // Contadores
  totalAbertas = 0;
  totalEmAndamento = 0;
  totalConcluidas = 0;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tecnicoNome = this.authService.getUserEmail();
    this.carregarOrdens();
    this.calcularContadores();
  }

  carregarOrdens(): void {
    // Dados mockados
    this.ordens = [
      {
        id: '1',
        titulo: 'Manutenção de Servidor',
        descricao: 'Servidor apresentando lentidão',
        cliente: 'Empresa ABC',
        status: 'em_andamento',
        prioridade: 'alta',
        dataAbertura: new Date('2025-12-20T08:00:00'),
        dataInicio: new Date('2025-12-20T09:00:00')
      },
      {
        id: '2',
        titulo: 'Instalação de Software',
        descricao: 'Instalar Office 365 em 5 máquinas',
        cliente: 'Empresa ABC',
        status: 'aberta',
        prioridade: 'media',
        dataAbertura: new Date('2025-12-21T10:00:00')
      },
      {
        id: '3',
        titulo: 'Backup de Dados',
        descricao: 'Realizar backup completo',
        cliente: 'Empresa ABC',
        status: 'concluida',
        prioridade: 'alta',
        dataAbertura: new Date('2025-12-18T14:00:00'),
        dataInicio: new Date('2025-12-18T15:00:00'),
        dataConclusao: new Date('2025-12-18T18:00:00')
      },
      {
        id: '4',
        titulo: 'Configuração de Email',
        descricao: 'Configurar contas de email corporativo',
        cliente: 'Empresa ABC',
        status: 'aberta',
        prioridade: 'baixa',
        dataAbertura: new Date('2025-12-21T11:00:00')
      },
      {
        id: '5',
        titulo: 'Reparo de Impressora',
        descricao: 'Impressora não está funcionando',
        cliente: 'Empresa ABC',
        status: 'em_andamento',
        prioridade: 'media',
        dataAbertura: new Date('2025-12-20T13:00:00'),
        dataInicio: new Date('2025-12-21T08:00:00')
      }
    ];
  }

  calcularContadores(): void {
    this.totalAbertas = this.ordens.filter(os => os.status === 'aberta').length;
    this.totalEmAndamento = this.ordens.filter(os => os.status === 'em_andamento').length;
    this.totalConcluidas = this.ordens.filter(os => os.status === 'concluida').length;
  }

  get ordensFiltradas(): OrdemServico[] {
    if (this.filtroStatus === 'todas') {
      return this.ordens;
    }
    return this.ordens.filter(os => os.status === this.filtroStatus);
  }

  iniciarOS(ordem: OrdemServico): void {
    ordem.status = 'em_andamento';
    ordem.dataInicio = new Date();
    this.calcularContadores();
    console.log('OS iniciada:', ordem);
    // TODO: Chamar API para atualizar no backend
  }

  concluirOS(ordem: OrdemServico): void {
    if (confirm('Deseja realmente concluir esta OS?')) {
      ordem.status = 'concluida';
      ordem.dataConclusao = new Date();
      this.calcularContadores();
      console.log('OS concluída:', ordem);
      // TODO: Chamar API para atualizar no backend
    }
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'aberta': 'bg-blue-100 text-blue-800',
      'em_andamento': 'bg-yellow-100 text-yellow-800',
      'concluida': 'bg-green-100 text-green-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getStatusText(status: string): string {
    const texts: { [key: string]: string } = {
      'aberta': 'Aberta',
      'em_andamento': 'Em Andamento',
      'concluida': 'Concluída'
    };
    return texts[status] || status;
  }

  getPrioridadeClass(prioridade: string): string {
    const classes: { [key: string]: string } = {
      'baixa': 'text-gray-600',
      'media': 'text-blue-600',
      'alta': 'text-orange-600',
      'urgente': 'text-red-600'
    };
    return classes[prioridade] || 'text-gray-600';
  }

  getPrioridadeIcon(prioridade: string): string {
    const icons: { [key: string]: string } = {
      'baixa': '↓',
      'media': '→',
      'alta': '↑',
      'urgente': '⚠'
    };
    return icons[prioridade] || '→';
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  logout(): void {
    if (confirm('Deseja realmente sair?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}
