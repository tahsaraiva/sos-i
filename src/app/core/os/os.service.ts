import { Injectable } from '@angular/core';

export interface Os {
  id: number;
  setor: string;
  maquina: string;
  descricao: string;
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA';
  status: 'ABERTO' | 'EM_ANDAMENTO' | 'CONCLUIDA';
  tecnico?: string;
  dataAbertura: Date;
  observacoes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class OsService {
  private osList: Os[] = [
    {
      id: 1,
      setor: 'Corte',
      maquina: 'Máquina 01',
      descricao: 'Falha no motor',
      prioridade: 'ALTA',
      status: 'ABERTO',
      tecnico: 'TECNICO1',
      dataAbertura: new Date(),
      observacoes: ''
    },
    {
      id: 2,
      setor: 'Solda',
      maquina: 'Máquina 02',
      descricao: 'Solda intermitente',
      prioridade: 'MEDIA',
      status: 'EM_ANDAMENTO',
      tecnico: 'TECNICO2',
      dataAbertura: new Date(),
      observacoes: ''
    }
  ];

  listarTodas(): Os[] {
    return this.osList;
  }

  criarOs(os: Omit<Os, 'id' | 'dataAbertura' | 'status'>) {
    this.osList.push({
      ...os,
      id: Date.now(),
      dataAbertura: new Date(),
      status: 'ABERTO'
    });
  }

  atualizarOs(id: number, dados: Partial<Os>) {
    const index = this.osList.findIndex(o => o.id === id);
    if (index !== -1) {
      this.osList[index] = { ...this.osList[index], ...dados };
    }
  }

  getHistorico(): Os[] {
    return this.osList;
  }
}
