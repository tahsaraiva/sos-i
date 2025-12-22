import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-execucao-os',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './execucao-os.component.html'
})
export class ExecucaoOsComponent {

  tecnicoEmail = 'tecnico@sos.com';
  tecnicoNome = 'Técnico Responsável';

  totalAbertas = 0;
  totalEmAndamento = 0;
  totalConcluidas = 0;

  ordensFiltradas: any[] = [];
  osVisualizadaId: number | null = null;

  // 🔵 MODAL
  modalAberto = false;
  osEditando: any = null;

  constructor(private router: Router) {
    this.carregarOS();
  }

  // ===============================
  // MOCK DE ORDENS DE SERVIÇO
  // ===============================
  carregarOS() {
    this.ordensFiltradas = [
      {
        id: 1,
        titulo: 'Manutenção da esteira',
        descricao: 'Esteira não está ligando',
        categoria: 'Mecânica',
        prioridade: 'alta',
        status: 'aberta',
        dataAbertura: new Date(),
        observacoes: []
      },
      {
        id: 2,
        titulo: 'Troca de sensor',
        descricao: 'Sensor com falha',
        categoria: 'Elétrica',
        prioridade: 'media',
        status: 'em_andamento',
        dataAbertura: new Date(),
        dataInicio: new Date(),
        observacoes: []
      }
    ];

    this.atualizarResumo();
  }

  atualizarResumo() {
    this.totalAbertas = this.ordensFiltradas.filter(o => o.status === 'aberta').length;
    this.totalEmAndamento = this.ordensFiltradas.filter(o => o.status === 'em_andamento').length;
    this.totalConcluidas = this.ordensFiltradas.filter(o => o.status === 'concluida').length;
  }

  // ===============================
  // AÇÕES DA TABELA
  // ===============================
  verOrdemDetalhes(id: number) {
    this.osVisualizadaId = this.osVisualizadaId === id ? null : id;
  }

  iniciarOS(os: any) {
    os.status = 'em_andamento';
    os.dataInicio = new Date();
    this.atualizarResumo();
  }

  // ===============================
  // MODAL DE EDIÇÃO
  // ===============================
  abrirModal(os: any) {
    this.osEditando = {
      ...os,
      causa: os.causa || '',
      acoes: os.acoes || '',
      pecas: os.pecas || '',
      tempoGasto: os.tempoGasto || 0
    };
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
    this.osEditando = null;
  }

salvarEdicao() {
  const index = this.ordensFiltradas.findIndex(
    o => o.id === this.osEditando.id
  );

  if (index !== -1) {
    const os = this.ordensFiltradas[index];

    // Atualiza status
    os.status = this.osEditando.status;

    // Controle de datas
    if (os.status === 'em_andamento' && !os.dataInicio) {
      os.dataInicio = new Date();
    }

    if (os.status === 'concluida') {
      os.dataConclusao = new Date();
    }

    // Dados técnicos
    os.causa = this.osEditando.causa;
    os.acoes = this.osEditando.acoes;
    os.pecas = this.osEditando.pecas;
    os.tempoGasto = this.osEditando.tempoGasto;
  }

  this.atualizarResumo();
  this.fecharModal();
}

  // ===============================
  // HELPERS DE UI
  // ===============================
  getPrioridadeIcon(prioridade: string) {
    if (prioridade === 'alta') return '🔴';
    if (prioridade === 'media') return '🟡';
    return '🟢';
  }

  getStatusText(status: string) {
    if (status === 'aberta') return 'Aberta';
    if (status === 'em_andamento') return 'Em andamento';
    return 'Concluída';
  }

  getStatusClass(status: string) {
    if (status === 'aberta') return 'bg-blue-100 text-blue-800';
    if (status === 'em_andamento') return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  }

  formatarData(data: any) {
    return new Date(data).toLocaleString('pt-BR');
  }

  formatarDataCurta(data: any) {
    return new Date(data).toLocaleDateString('pt-BR');
  }

  logout() {
    if (confirm('Deseja realmente sair?')) {
      this.router.navigate(['/login']);
    }
  }
}
