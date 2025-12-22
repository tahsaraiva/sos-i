import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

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

  tecnicos = [
    { nome: 'Carlos' },
    { nome: 'Ana' },
    { nome: 'João' }
  ];

  metricas = {
    osAbertas: 0,
    osEmAndamento: 0,
    osConcluidas: 0,
    mediaTempoAtendimento: 5
  };

  isLoading = true;
  error: string | null = null;

  constructor(private ordensService: OrdensService) {}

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
          this.ordens = ordens ?? [];
          this.calcularMetricas();
          this.isLoading = false;
        },
        error: () => {
          this.error = 'Erro ao carregar ordens';
          this.isLoading = false;
        }
      });
  }

  calcularMetricas(): void {
    this.metricas.osAbertas =
      this.ordens.filter(o => o.status === 'aberta').length;

    this.metricas.osEmAndamento =
      this.ordens.filter(o => o.status === 'em_andamento').length;

    this.metricas.osConcluidas =
      this.ordens.filter(o => o.status === 'concluida').length;
  }

  formatarTempo(horas: number): string {
    if (horas < 1) return `${Math.round(horas * 60)} min`;
    if (horas < 24) return `${horas.toFixed(1)} h`;
    return `${Math.floor(horas / 24)}d`;
  }

  // ==========================
  // OS SEM TÉCNICO (FIXO)
  // ==========================
  getOsSemTecnico(): any[] {
    return this.ordens.filter(os => !os.tecnico);
  }

  atribuirTecnico(os: any, tecnicoNome: string): void {
    os.tecnico = tecnicoNome;
    console.log(`Técnico ${tecnicoNome} atribuído à OS ${os.id}`);
  }

  // ==========================
  // AGRUPAR OS ABERTAS POR TÉCNICO
  // ==========================
  getOrdensAbertasPorTecnico() {
    const grupos: { [key: string]: any[] } = {};

    this.ordens
      .filter(o => o.status === 'aberta' && o.tecnico)
      .forEach(os => {
        if (!grupos[os.tecnico]) {
          grupos[os.tecnico] = [];
        }
        grupos[os.tecnico].push(os);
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
}
