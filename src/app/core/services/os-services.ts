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

  private osList: Os[] = [];

  // ✅ CRIAR OS
  criarOs(os: Omit<Os, 'id' | 'status' | 'dataAbertura'>): void {
    this.osList.push({
      ...os,
      id: Date.now(),
      status: 'ABERTO',
      dataAbertura: new Date()
    });
  }

  // ✅ LISTAR TODAS AS OS
  listarTodas(): Os[] {
    return this.osList;
  }

  // ✅ ATUALIZAR OS
  atualizarOs(id: number, dados: Partial<Os>): void {
    const index = this.osList.findIndex(o => o.id === id);
    if (index !== -1) {
      this.osList[index] = {
        ...this.osList[index],
        ...dados
      };
    }
  }
}
