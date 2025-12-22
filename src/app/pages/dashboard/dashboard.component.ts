import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // necessário para ngModel
import { Subject, takeUntil } from 'rxjs';

import { DashboardService } from '../../services/dashboard.service';
import { OrdensService } from '../../services/ordens.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  ordens: any[] = [];
  ordensFiltradas: any[] = [];

  metricas: any = {}; // pode tipar melhor se quiser

  tecnicos = [
    { nome: 'Carlos' },
    { nome: 'Ana' },
    { nome: 'João' }
  ];

  isLoading = true;
  error: string | null = null;

  constructor(
    private dashboardService: DashboardService,
    private ordensService: OrdensService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarOrdens();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  carregarOrdens(): void {
    this.isLoading = true;
    this.ordensService.getOrdens()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ordens => {
          this.ordens = ordens;
          this.cd.detectChanges();
          this.isLoading = false;
        },
        error: err => {
          this.error = 'Erro ao carregar ordens';
          this.isLoading = false;
        }
      });
  }

  filtrarPorStatus(status: string): void {
    this.ordensFiltradas = this.ordens.filter(o => o.status === status);
  }

  recarregar(): void {
    this.carregarOrdens();
    this.ordensFiltradas = [];
  }

  // ======================
  // OS ABERTAS
  // ======================
  getOrdensAbertas(): any[] {
    return this.ordens.filter(o => o.status === 'aberta');
  }

  getOrdensAbertasPorTecnico() {
    const grupos: { [key: string]: any[] } = {};

    this.getOrdensAbertas().forEach(os => {
      const tecnico = os.tecnico || this.tecnicos[os.id % this.tecnicos.length].nome;
      if (!grupos[tecnico]) grupos[tecnico] = [];
      grupos[tecnico].push(os);
    });

    return Object.keys(grupos).map(tecnico => ({
      tecnico,
      ordens: grupos[tecnico]
    }));
  }

  getCorStatus(status: string): string {
    return status === 'aberta'
      ? 'bg-blue-500'
      : status === 'em_andamento'
      ? 'bg-yellow-500'
      : 'bg-green-500';
  }

  alterarTecnico(os: any, tecnicoNome: string) {
    os.tecnico = tecnicoNome;
    console.log(`Técnico da OS ${os.id} alterado para ${tecnicoNome}`);
    // Aqui você pode chamar backend para persistir a alteração
  }

  formatarTempo(horas: number): string {
    if (horas < 1) return `${Math.round(horas * 60)} min`;
    if (horas < 24) return `${horas.toFixed(1)} h`;
    return `${Math.floor(horas / 24)}d`;
  }
}
