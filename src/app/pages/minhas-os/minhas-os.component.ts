import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-minhas-os',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './minhas-os.component.html'
})
export class MinhasOsComponent {

  minhasOs: Os[] = [];
  tecnicoLogado = 'TECNICO1'; // mock

  constructor(private osService: OsService) {}

  ngOnInit(): void {
    this.minhasOs = this.osService
      .listarTodas()
      .filter(os => os.tecnico === this.tecnicoLogado);
  }

  atualizar(os: Os) {
    this.osService.atualizarOs(os.id, {
      status: os.status,
      observacoes: os.observacoes
    });
    alert('OS atualizada');
  }
}
