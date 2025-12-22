export interface OrdemServico {
  id: string;
  titulo: string;
  descricao: string;
  status: StatusOS;
  tecnicoId: string;
  tecnicoNome: string;
  clienteId: string;
  clienteNome: string;
  dataAbertura: Date;
  dataInicio?: Date;
  dataConclusao?: Date;
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente';
  categoria: string;
}

export enum StatusOS {
  ABERTA = 'aberta',
  EM_ANDAMENTO = 'em_andamento',
  CONCLUIDA = 'concluida',
  CANCELADA = 'cancelada'
}

export interface DashboardMetrics {
  osAbertas: number;
  osEmAndamento: number;
  osConcluidas: number;
  totalOS: number;
  mediaTempoAtendimento: number; 
}

export interface OsPorTecnico {
  tecnicoId: string;
  tecnicoNome: string;
  osAbertas: number;
  osEmAndamento: number;
  osConcluidas: number;
  total: number;
  mediaTempoAtendimento: number;
}

export interface DashboardData {
  metricas: DashboardMetrics;
  osPorTecnico: OsPorTecnico[];
  ordensServico: OrdemServico[];
}
