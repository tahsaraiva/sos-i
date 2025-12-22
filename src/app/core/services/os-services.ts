import { Injectable } from "@angular/core";

// src/app/core/services/os.service.ts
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

@Injectable({ providedIn: 'root' })
export class OsService {
  private osList: Os[] = [];
  private historico: string[] = [];

  listarTodas(): Os[] {
    return this.osList;
  }

  criarOs(os: Omit<Os, 'id' | 'dataAbertura' | 'status'>) {
    const novaOs: Os = {
      ...os,
      id: Date.now(),
      status: 'ABERTO',
      dataAbertura: new Date()
    };
    this.osList.push(novaOs);
    this.historico.push(`OS ${novaOs.id} criada com prioridade ${novaOs.prioridade}`);
  }

  atualizarOs(id: number, dados: Partial<Os>) {
    const index = this.osList.findIndex(o => o.id === id);
    if (index !== -1) {
      const osAnterior = { ...this.osList[index] };
      this.osList[index] = { ...this.osList[index], ...dados };
      this.historico.push(
        `OS ${id} atualizada: Prioridade ${osAnterior.prioridade} → ${this.osList[index].prioridade}, Técnico: ${dados.tecnico || osAnterior.tecnico}`
      );
    }
  }

  getHistorico(): string[] {
    return this.historico;
  }
}
