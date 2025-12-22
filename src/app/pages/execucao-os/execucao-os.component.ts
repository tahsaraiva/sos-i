import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

interface OrdemServico {
  id: string;
  titulo: string;
  descricao: string;
  cliente: string;
  status: 'aberta' | 'em_andamento' | 'concluida';
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente';
  categoria: string;
  dataAbertura: Date;
  dataInicio?: Date;
  dataConclusao?: Date;
  observacoes: Observacao[];
}

interface Observacao {
  id: string;
  texto: string;
  autor: string;
  data: Date;
}

@Component({
  selector: 'app-execucao-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './execucao-os.component.html',
  styleUrls: ['./execucao-os.component.css']
})
export class ExecucaoOsComponent implements OnInit {
  tecnicoNome: string = '';
  tecnicoEmail: string = '';
  ordens: OrdemServico[] = [];
  osSelecionada: OrdemServico | null = null;

  // Controles do modal
  modalAberto: boolean = false;
  novaObservacao: string = '';

  // Filtros
  filtroStatus: string = 'todas';

  // Estados
  loading: boolean = false;
  sucesso: string = '';
  erro: string = '';

  // Controle de visualização por clique
  osVisualizadaId: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tecnicoEmail = this.authService.getUserEmail();
    this.tecnicoNome = this.tecnicoEmail.split('@')[0];
    this.carregarOrdens();
  }

  carregarOrdens(): void {
    // Dados mockados
    this.ordens = [
      {
        id: '1',
        titulo: 'Manutenção de Servidor',
        descricao: 'Servidor apresentando lentidão. Verificar memória RAM e processos em execução.',
        cliente: 'Empresa ABC',
        status: 'em_andamento',
        prioridade: 'alta',
        categoria: 'Infraestrutura',
        dataAbertura: new Date('2025-12-20T08:00:00'),
        dataInicio: new Date('2025-12-20T09:00:00'),
        observacoes: [
          {
            id: '1',
            texto: 'Iniciando diagnóstico do servidor',
            autor: 'João Silva',
            data: new Date('2025-12-20T09:05:00')
          }
        ]
      },
      {
        id: '2',
        titulo: 'Instalação de Software',
        descricao: 'Instalar Office 365 em 5 máquinas do departamento financeiro',
        cliente: 'Empresa ABC',
        status: 'aberta',
        prioridade: 'media',
        categoria: 'Software',
        dataAbertura: new Date('2025-12-21T10:00:00'),
        observacoes: []
      },
      {
        id: '3',
        titulo: 'Configuração de Email',
        descricao: 'Configurar contas de email corporativo para novos funcionários',
        cliente: 'Empresa ABC',
        status: 'aberta',
        prioridade: 'baixa',
        categoria: 'Suporte',
        dataAbertura: new Date('2025-12-21T11:00:00'),
        observacoes: []
      },
      {
        id: '4',
        titulo: 'Backup Concluído',
        descricao: 'Backup completo dos servidores',
        cliente: 'Empresa ABC',
        status: 'concluida',
        prioridade: 'alta',
        categoria: 'Infraestrutura',
        dataAbertura: new Date('2025-12-18T14:00:00'),
        dataInicio: new Date('2025-12-18T15:00:00'),
        dataConclusao: new Date('2025-12-18T18:00:00'),
        observacoes: [
          {
            id: '2',
            texto: 'Backup iniciado às 15:00',
            autor: 'João Silva',
            data: new Date('2025-12-18T15:00:00')
          },
          {
            id: '3',
            texto: 'Backup concluído com sucesso. Total: 2.5TB',
            autor: 'João Silva',
            data: new Date('2025-12-18T18:00:00')
          }
        ]
      }
    ];

    console.log('📋 Ordens carregadas:', this.ordens.length);
  }

  // Filtragem
  get ordensFiltradas(): OrdemServico[] {
    if (this.filtroStatus === 'todas') {
      return this.ordens;
    }
    return this.ordens.filter(os => os.status === this.filtroStatus);
  }

  // Totais
  get totalAbertas(): number {
    return this.ordens.filter(os => os.status === 'aberta').length;
  }

  get totalEmAndamento(): number {
    return this.ordens.filter(os => os.status === 'em_andamento').length;
  }

  get totalConcluidas(): number {
    return this.ordens.filter(os => os.status === 'concluida').length;
  }

  // Modal
  abrirModal(ordem: OrdemServico): void {
    this.osSelecionada = ordem;
    this.modalAberto = true;
    this.novaObservacao = '';
    this.sucesso = '';
    this.erro = '';
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.osSelecionada = null;
    this.novaObservacao = '';
  }

  // Controle de visualização por clique
  verOrdemDetalhes(id: string): void {
    if (this.osVisualizadaId === id) {
      this.osVisualizadaId = null;
    } else {
      this.osVisualizadaId = id;
    }
  }

  isOrdemVisualizada(id: string): boolean {
    return this.osVisualizadaId === id;
  }

  // OS actions
  iniciarOS(ordem: OrdemServico): void {
    if (confirm(`Deseja iniciar a OS: ${ordem.titulo}?`)) {
      this.loading = true;
      setTimeout(() => {
        ordem.status = 'em_andamento';
        ordem.dataInicio = new Date();
        ordem.observacoes.push({
          id: Date.now().toString(),
          texto: 'Atendimento iniciado',
          autor: this.tecnicoNome,
          data: new Date()
        });
        this.loading = false;
        this.mostrarSucesso('OS iniciada com sucesso! ✅');
      }, 500);
    }
  }

  concluirOS(): void {
    if (!this.osSelecionada) return;
    if (confirm(`Deseja concluir a OS: ${this.osSelecionada.titulo}?`)) {
      this.loading = true;
      setTimeout(() => {
        this.osSelecionada!.status = 'concluida';
        this.osSelecionada!.dataConclusao = new Date();
        this.osSelecionada!.observacoes.push({
          id: Date.now().toString(),
          texto: 'Atendimento concluído',
          autor: this.tecnicoNome,
          data: new Date()
        });
        this.loading = false;
        this.mostrarSucesso('OS concluída com sucesso! 🎉');
        setTimeout(() => this.fecharModal(), 1000);
      }, 500);
    }
  }

  adicionarObservacao(): void {
    if (!this.osSelecionada || !this.novaObservacao.trim()) {
      this.erro = 'Digite uma observação';
      setTimeout(() => this.erro = '', 3000);
      return;
    }
    this.loading = true;
    setTimeout(() => {
      this.osSelecionada!.observacoes.push({
        id: Date.now().toString(),
        texto: this.novaObservacao.trim(),
        autor: this.tecnicoNome,
        data: new Date()
      });
      this.novaObservacao = '';
      this.loading = false;
      this.mostrarSucesso('Observação adicionada!');
    }, 300);
  }

  voltarParaEmAndamento(): void {
    if (!this.osSelecionada) return;
    if (confirm('Deseja voltar esta OS para "Em Andamento"?')) {
      this.loading = true;
      setTimeout(() => {
        this.osSelecionada!.status = 'em_andamento';
        this.osSelecionada!.dataConclusao = undefined;
        this.loading = false;
        this.mostrarSucesso('Status alterado para "Em Andamento"');
      }, 300);
    }
  }

  mostrarSucesso(mensagem: string): void {
    this.sucesso = mensagem;
    setTimeout(() => this.sucesso = '', 3000);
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
      'baixa': '🔵',
      'media': '🟡',
      'alta': '🟠',
      'urgente': '🔴'
    };
    return icons[prioridade] || '⚪';
  }

  formatarData(data: Date): string {
    return new Date(data).toLocaleString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  formatarDataCurta(data: Date): string {
    return new Date(data).toLocaleString('pt-BR', {
      day: '2-digit', month: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  }

  logout(): void {
    if (confirm('Deseja realmente sair?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}
