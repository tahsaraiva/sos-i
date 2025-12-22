import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { DashboardData, DashboardMetrics, OsPorTecnico } from '../../models/ordem-servico.model';


@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  
  getDashboardDataMock(): Observable<DashboardData> {
  const data: DashboardData = {
    metricas: {
      osAbertas: 12,
      osEmAndamento: 8,
      osConcluidas: 20,
      totalOS: 40,
      mediaTempoAtendimento: 3.5
    },
    osPorTecnico: [
      {
        tecnicoId: '1',
        tecnicoNome: 'João Silva',
        osAbertas: 5,
        osEmAndamento: 3,
        osConcluidas: 2,
        total: 10,
        mediaTempoAtendimento: 2
      },
      {
        tecnicoId: '2',
        tecnicoNome: 'Maria Souza',
        osAbertas: 4,
        osEmAndamento: 4,
        osConcluidas: 7,
        total: 15,
        mediaTempoAtendimento: 4
      },
      {
        tecnicoId: '3',
        tecnicoNome: 'Carlos Lima',
        osAbertas: 3,
        osEmAndamento: 1,
        osConcluidas: 1,
        total: 5,
        mediaTempoAtendimento: 1.5
      }
    ],
    ordensServico: []
  };

  return of(data).pipe(delay(1000)); // simula carregamento
}
}
