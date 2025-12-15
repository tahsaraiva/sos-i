import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-gerenciar-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">
      <h1 class="text-xl font-bold mb-4">Gerenciar OS</h1>

      <div *ngFor="let o of osList" class="border p-4 rounded mb-3">
        <p><strong>{{ o.maquina }}</strong> - {{ o.descricao }}</p>

        <select [(ngModel)]="o.prioridade" class="border p-1 rounded mt-2">
          <option value="BAIXA">Baixa</option>
          <option value="MEDIA">Média</option>
          <option value="ALTA">Alta</option>
        </select>

        <input
          type="text"
          [(ngModel)]="o.tecnico"
          placeholder="Técnico"
          class="border p-1 rounded ml-2"
        />

        <button
          (click)="salvar(o)"
          class="ml-3 bg-blue-500 text-white px-3 py-1 rounded"
        >
          Salvar
        </button>
      </div>
    </div>
  `
})
export class GerenciarOsComponent {

  osList: Os[] = [];

  constructor(private osService: OsService) {
    this.osList = this.osService.listarTodas();
  }

  salvar(os: Os) {
    this.osService.atualizarOs(os.id, os);
  }
}
