import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-gerenciar-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">
      <h1 class="text-xl font-bold mb-4">Gerenciar Ordens de Serviço</h1>
      <table class="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th class="border p-2">ID</th>
            <th class="border p-2">Setor</th>
            <th class="border p-2">Máquina</th>
            <th class="border p-2">Descrição</th>
            <th class="border p-2">Prioridade</th>
            <th class="border p-2">Técnico</th>
            <th class="border p-2">Status</th>
            <th class="border p-2">Data Abertura</th>
            <th class="border p-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let os of osList">
            <td class="border p-2">{{ os.id }}</td>
            <td class="border p-2">{{ os.setor }}</td>
            <td class="border p-2">{{ os.maquina }}</td>
            <td class="border p-2">{{ os.descricao }}</td>
            <td class="border p-2">
              <select [(ngModel)]="os.prioridade" class="border p-1 rounded">
                <option value="BAIXA">BAIXA</option>
                <option value="MEDIA">MÉDIA</option>
                <option value="ALTA">ALTA</option>
              </select>
            </td>
            <td class="border p-2">
              <input
                type="text"
                [(ngModel)]="os.tecnico"
                placeholder="Nome do técnico"
                class="border p-1 rounded"
              />
            </td>
            <td class="border p-2">{{ os.status }}</td>
            <td class="border p-2">{{ os.dataAbertura | date:'short' }}</td>
            <td class="border p-2">
              <button
                class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                (click)="salvarOs(os)"
              >
                Salvar
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-lg font-semibold mt-6 mb-2">Histórico</h2>
      <ul class="list-disc pl-6">
        <li *ngFor="let evento of historico">
          OS {{ evento.id }} - {{ evento.descricao }} - {{ evento.status }}
        </li>
      </ul>
    </div>
  `,
  styleUrls: ['./gerenciar-os.component.css']
})
export class GerenciarOsComponent implements OnInit {
  osList: Os[] = [];
  historico: Os[] = [];

  constructor(private osService: OsService) {}

  ngOnInit(): void {
    this.osList = this.osService.listarTodas();
    this.historico = this.osService.getHistorico();
  }

  salvarOs(os: Os) {
    this.osService.atualizarOs(os.id, {
      prioridade: os.prioridade,
      tecnico: os.tecnico
    });
    alert(`OS ${os.id} atualizada com sucesso!`);
  }
}
