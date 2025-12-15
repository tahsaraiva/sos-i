import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-lista-os',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold mb-4">Todas as OS Cadastradas</h1>

      <div *ngIf="todasOs.length === 0" class="text-gray-500">
        Nenhuma OS cadastrada.
      </div>

      <div *ngFor="let o of todasOs" class="border p-4 rounded mb-3 shadow-sm hover:shadow-md transition">
        <div class="flex justify-between items-center">
          <div>
            <strong>{{o.maquina}} - {{o.setor}}</strong> 
            <span class="ml-2 px-2 py-1 rounded text-white" [ngClass]="{
              'bg-green-500': o.status === 'CONCLUIDA',
              'bg-yellow-500': o.status === 'EM_ANDAMENTO',
              'bg-red-500': o.status === 'ABERTO'
            }">{{o.status}}</span>
          </div>
          <span class="text-gray-600 text-sm">Prioridade: {{o.prioridade}}</span>
        </div>
        <p class="mt-2"><strong>Descrição:</strong> {{o.descricao}}</p>
        <p><strong>Técnico:</strong> {{o.tecnico || '-'}}</p>
        <p><strong>Data de abertura:</strong> {{o.dataAbertura | date:'short'}}</p>
        <p *ngIf="o.observacoes"><strong>Observações:</strong> {{o.observacoes}}</p>
      </div>
    </div>
  `
})
export class ListaOsComponent {
  todasOs: Os[] = [];

  constructor(private osService: OsService) {
    this.todasOs = this.osService.listarTodas();
  }
}
