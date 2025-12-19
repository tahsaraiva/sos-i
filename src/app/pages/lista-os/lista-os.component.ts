import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OsService, Os } from '../../core/os/os.service';

@Component({
  selector: 'app-lista-os',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-os.component.html',
  styleUrls: ['./lista-os.component.css']
})
export class ListaOsComponent {
  todasOs: Os[] = [];

  constructor(private osService: OsService) {
    this.todasOs = this.osService.listarTodas();
  }
}
