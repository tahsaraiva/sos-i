import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { OrdemServico, DashboardData, DashboardMetrics, OsPorTecnico, StatusOS } from '../models/ordem-servico.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:4200/api';

  constructor(private http: HttpClient) {}

  // Método para buscar dados do dashboard
  getDashboardData(): Observable<DashboardData> {
    return this.http.get<OrdemServico[]>(`${this.apiUrl}/ordens-servico`)
      .pipe(
        map(ordensServico => this.processarDadosDashboard(ordensServico))
      );
  }

  // Processa os dados brutos e calcula métricas
  private processarDadosDashboard(ordensServico: OrdemServico[]): DashboardData {
    const metricas = this.calcularMetricas(ordensServico);
    const osPorTecnico = this.calcularOsPorTecnico(ordensServico);

    return {
      metricas,
      osPorTecnico,
      ordensServico
    };
  }

  // Calcula métricas gerais
  private calcularMetricas(ordensServico: OrdemServico[]): DashboardMetrics {
    const osAbertas = ordensServico.filter(os => os.status === StatusOS.ABERTA).length;
    const osEmAndamento = ordensServico.filter(os => os.status === StatusOS.EM_ANDAMENTO).length;
    const osConcluidas = ordensServico.filter(os => os.status === StatusOS.CONCLUIDA).length;
    
    const mediaTempoAtendimento = this.calcularMediaTempo(
      ordensServico.filter(os => os.status === StatusOS.CONCLUIDA)
    );

    return {
      osAbertas,
      osEmAndamento,
      osConcluidas,
      totalOS: ordensServico.length,
      mediaTempoAtendimento
    };
  }

  // Calcula OS por técnico
  private calcularOsPorTecnico(ordensServico: OrdemServico[]): OsPorTecnico[] {
    const tecnicos = new Map<string, OsPorTecnico>();

    ordensServico.forEach(os => {
      if (!tecnicos.has(os.tecnicoId)) {
        tecnicos.set(os.tecnicoId, {
          tecnicoId: os.tecnicoId,
          tecnicoNome: os.tecnicoNome,
          osAbertas: 0,
          osEmAndamento: 0,
          osConcluidas: 0,
          total: 0,
          mediaTempoAtendimento: 0
        });
      }

      const tecnico = tecnicos.get(os.tecnicoId)!;
      tecnico.total++;

      switch (os.status) {
        case StatusOS.ABERTA:
          tecnico.osAbertas++;
          break;
        case StatusOS.EM_ANDAMENTO:
          tecnico.osEmAndamento++;
          break;
        case StatusOS.CONCLUIDA:
          tecnico.osConcluidas++;
          break;
      }
    });

    // Calcula média de tempo para cada técnico
    tecnicos.forEach((tecnico, tecnicoId) => {
      const osConcluidas = ordensServico.filter(
        os => os.tecnicoId === tecnicoId && os.status === StatusOS.CONCLUIDA
      );
      tecnico.mediaTempoAtendimento = this.calcularMediaTempo(osConcluidas);
    });

    return Array.from(tecnicos.values());
  }

  // Calcula média de tempo de atendimento em horas
  private calcularMediaTempo(ordensServico: OrdemServico[]): number {
    if (ordensServico.length === 0) return 0;

    const tempoTotal = ordensServico.reduce((acc, os) => {
      if (os.dataAbertura && os.dataConclusao) {
        const abertura = new Date(os.dataAbertura).getTime();
        const conclusao = new Date(os.dataConclusao).getTime();
        const diferencaHoras = (conclusao - abertura) / (1000 * 60 * 60);
        return acc + diferencaHoras;
      }
      return acc;
    }, 0);

    return Math.round((tempoTotal / ordensServico.length) * 100) / 100;
  }

  // Método para dados mockados
  getDashboardDataMock(): Observable<DashboardData> {
    const mockData: OrdemServico[] = [
      {
        id: '1',
        titulo: 'Instalação de rede',
        descricao: 'Instalar rede no escritório',
        status: StatusOS.ABERTA,
        tecnicoId: 'tec1',
        tecnicoNome: 'João Silva',
        clienteId: 'cli1',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-20T08:00:00'),
        prioridade: 'alta',
        categoria: 'Infraestrutura'
      },
      {
        id: '2',
        titulo: 'Manutenção computador',
        descricao: 'Trocar HD defeituoso',
        status: StatusOS.EM_ANDAMENTO,
        tecnicoId: 'tec1',
        tecnicoNome: 'João Silva',
        clienteId: 'cli2',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-19T10:00:00'),
        dataInicio: new Date('2025-12-20T09:00:00'),
        prioridade: 'media',
        categoria: 'Hardware'
      },
      {
        id: '3',
        titulo: 'Suporte software',
        descricao: 'Configurar email corporativo',
        status: StatusOS.CONCLUIDA,
        tecnicoId: 'tec2',
        tecnicoNome: 'Maria Santos',
        clienteId: 'cli1',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-18T14:00:00'),
        dataInicio: new Date('2025-12-18T15:00:00'),
        dataConclusao: new Date('2025-12-18T16:30:00'),
        prioridade: 'baixa',
        categoria: 'Software'
      },
      {
        id: '4',
        titulo: 'Backup de dados',
        descricao: 'Realizar backup completo do servidor',
        status: StatusOS.CONCLUIDA,
        tecnicoId: 'tec1',
        tecnicoNome: 'João Silva',
        clienteId: 'cli3',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-17T08:00:00'),
        dataInicio: new Date('2025-12-17T09:00:00'),
        dataConclusao: new Date('2025-12-17T18:00:00'),
        prioridade: 'alta',
        categoria: 'Infraestrutura'
      },
      {
        id: '5',
        titulo: 'Instalação de impressora',
        descricao: 'Configurar impressora de rede',
        status: StatusOS.ABERTA,
        tecnicoId: 'tec2',
        tecnicoNome: 'Maria Santos',
        clienteId: 'cli2',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-21T10:00:00'),
        prioridade: 'media',
        categoria: 'Hardware'
      },
      {
        id: '6',
        titulo: 'Atualização de sistema',
        descricao: 'Atualizar Windows em 10 máquinas',
        status: StatusOS.EM_ANDAMENTO,
        tecnicoId: 'tec2',
        tecnicoNome: 'Maria Santos',
        clienteId: 'cli1',
        clienteNome: 'Empresa ABC',
        dataAbertura: new Date('2025-12-20T14:00:00'),
        dataInicio: new Date('2025-12-21T08:00:00'),
        prioridade: 'media',
        categoria: 'Software'
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(this.processarDadosDashboard(mockData));
        observer.complete();
      }, 500); // Simula delay de rede
    });
  }
}
