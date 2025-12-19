import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-gerenciar-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gerenciar-os.component.html'
})
export class GerenciarOsComponent implements OnInit {

  osList: Os[] = [];

  constructor(private osService: OsService) {}

  ngOnInit(): void {
    this.osList = this.osService.listarTodas();
  }

  salvar(os: Os) {
    this.osService.atualizarOs(os.id, {
      prioridade: os.prioridade,
      tecnico: os.tecnico
    });
    alert('OS atualizada');
  }
}
