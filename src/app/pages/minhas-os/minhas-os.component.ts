import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-minhas-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">
      <h1 class="text-xl font-bold mb-4">Minhas Ordens de Serviço</h1>

      <div *ngFor="let o of minhasOs" class="border p-4 rounded mb-3">
        <p><strong>Máquina:</strong> {{ o.maquina }}</p>
        <p><strong>Descrição:</strong> {{ o.descricao }}</p>

        <textarea
          [(ngModel)]="o.observacoes"
          placeholder="Observações"
          class="w-full p-2 border rounded mt-2"
        ></textarea>

        <select
          [(ngModel)]="o.status"
          class="p-2 border rounded mt-2"
        >
          <option value="ABERTO">Aberto</option>
          <option value="EM_ANDAMENTO">Em andamento</option>
          <option value="CONCLUIDA">Concluída</option>
        </select>

        <button
          (click)="salvar(o)"
          class="ml-2 bg-green-600 text-white px-3 py-1 rounded"
        >
          Salvar
        </button>
      </div>
    </div>
  `
})
export class MinhasOsComponent {

  minhasOs: Os[] = [];

  constructor(private osService: OsService) {
    this.minhasOs = this.osService.listarTodas();
  }

  salvar(os: Os) {
    this.osService.atualizarOs(os.id, os);
  }
}
