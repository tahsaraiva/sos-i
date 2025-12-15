import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-abrir-os',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="p-6 max-w-lg mx-auto">
      <h1 class="text-2xl font-bold mb-4">Abrir OS</h1>
      <form (ngSubmit)="abrirOs()" class="bg-white p-4 rounded shadow-md space-y-3">
        <input type="text" placeholder="Setor" [(ngModel)]="setor" name="setor" class="w-full p-2 border rounded"/>
        <input type="text" placeholder="Máquina/Equipamento" [(ngModel)]="maquina" name="maquina" class="w-full p-2 border rounded"/>
        <textarea placeholder="Descrição da falha" [(ngModel)]="descricao" name="descricao" class="w-full p-2 border rounded"></textarea>
        <select [(ngModel)]="prioridade" name="prioridade" class="w-full p-2 border rounded">
          <option value="BAIXA">Baixa</option>
          <option value="MEDIA">Média</option>
          <option value="ALTA">Alta</option>
        </select>
        <button class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Abrir OS</button>
      </form>

      <h2 class="text-xl font-bold mt-6 mb-2">Minhas OS Abertas</h2>
      <div *ngFor="let o of minhasOs" class="border p-2 rounded mb-2">
        <strong>{{o.maquina}} - {{o.setor}}</strong> | Prioridade: {{o.prioridade}} | Status: {{o.status}}
      </div>
    </div>
  `
})
export class AbrirOsComponent {
  setor = '';
  maquina = '';
  descricao = '';
  prioridade: 'BAIXA' | 'MEDIA' | 'ALTA' = 'MEDIA';

  minhasOs: Os[] = [];

  constructor(private osService: OsService) {
    this.minhasOs = this.osService.listarTodas(); // Aqui simplificado sem usuário
  }

  abrirOs() {
    this.osService.criarOs({
      setor: this.setor,
      maquina: this.maquina,
      descricao: this.descricao,
      prioridade: this.prioridade
    });

    this.minhasOs = this.osService.listarTodas();
    this.setor = '';
    this.maquina = '';
    this.descricao = '';
    this.prioridade = 'MEDIA';
  }
}
