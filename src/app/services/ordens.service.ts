import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Observacao {
  id: string;
  texto: string;
  autor: string;
  data: Date;
}

export interface OrdemServico {
  id: string;
  titulo: string;
  descricao: string;
  cliente: string;
  status: 'aberta' | 'em_andamento' | 'concluida';
  prioridade: 'baixa' | 'media' | 'alta';
  categoria: string;
  dataAbertura: Date;
  dataInicio?: Date;
  dataConclusao?: Date;
  observacoes: Observacao[];
}

@Injectable({
  providedIn: 'root'
})
export class OrdensService {

  private ordens: OrdemServico[] = [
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
      observacoes: []
    },
    {
      id: '5',
      titulo: 'Instalação de rede',
      descricao: 'Instalar rede no escritório',
      cliente: 'Empresa ABC',
      status: 'concluida',
      prioridade: 'alta',
      categoria: 'Infraestrutura',
      dataAbertura: new Date('2025-12-10T14:00:00'),
      dataInicio: new Date('2025-12-11T15:00:00'),
      dataConclusao: new Date('2025-12-12T18:00:00'),
      observacoes: []
    },
    {
      id: '6',
      titulo: 'Instalação de impressora',
      descricao: 'Configurar impressora na rede',
      cliente: 'Empresa ABC',
      status: 'em_andamento',
      prioridade: 'alta',
      categoria: 'Hardware',
      dataAbertura: new Date('2025-12-20T14:00:00'),
      dataInicio: new Date('2025-12-20T15:00:00'),
      dataConclusao: new Date('2025-12-23T18:00:00'),
      observacoes: []
    }
        

  ];

  getOrdens(): Observable<OrdemServico[]> {
    return of(this.ordens);
  }
}
