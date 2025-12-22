import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

import { DashboardService } from '../../services/dashboard.service';
import { OrdensService, OrdemServico } from '../../services/ordens.service';
import { DashboardData, DashboardMetrics } from '../../models/ordem-servico.model';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  // Dashboard
  dashboardData: DashboardData | null = null;
  metricas: DashboardMetrics | null = null;

  // Ordens de serviço
  ordens: OrdemServico[] = [];
  ordensFiltradas: OrdemServico[] = [];
  statusSelecionado: 'aberta' | 'em_andamento' | 'concluida' | null = null;

  // UI
  isLoading: boolean = true;
  error: string | null = null;

  constructor(
    private dashboardService: DashboardService,
    private ordensService: OrdensService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('🔵 Dashboard iniciado');
    this.carregarDashboard();
    this.carregarOrdens();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

    // Dashboard (métricas)
  
  carregarDashboard(): void {
    this.isLoading = true;
    this.error = null;

    this.dashboardService
      .getDashboardDataMock()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.dashboardData = data;
          this.metricas = data.metricas;
          this.isLoading = false;
          this.cd.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.error = 'Erro ao carregar dashboard';
          this.isLoading = false;
          this.cd.detectChanges();
        }
      });
  }

  // Ordens de Serviço

  carregarOrdens(): void {
    this.ordensService
      .getOrdens()
      .pipe(takeUntil(this.destroy$))
      .subscribe(ordens => {
        this.ordens = ordens;
        this.cd.detectChanges();
      });
  }

  filtrarPorStatus(status: 'aberta' | 'em_andamento' | 'concluida'): void {
    this.statusSelecionado = status;
    this.ordensFiltradas = this.ordens.filter(os => os.status === status);
  }

  limparFiltro(): void {
    this.statusSelecionado = null;
    this.ordensFiltradas = [];
  }

  // Utilidades
 
  formatarTempo(horas: number): string {
    if (horas < 1) {
      return `${Math.round(horas * 60)} min`;
    }

    if (horas < 24) {
      return `${horas.toFixed(1)} h`;
    }

    const dias = Math.floor(horas / 24);
    const horasRestantes = Math.round(horas % 24);
    return `${dias}d ${horasRestantes}h`;
  }

  getCorStatus(status: string): string {
    const cores: { [key: string]: string } = {
      aberta: 'bg-blue-500',
      em_andamento: 'bg-yellow-500',
      concluida: 'bg-green-500'
    };

    return cores[status] || 'bg-gray-500';
  }

  recarregar(): void {
    this.carregarDashboard();
    this.limparFiltro();
  }
}
