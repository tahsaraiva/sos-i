import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bg-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">

          <!-- ESQUERDA -->
          <div class="flex items-center gap-6">
            <h1 class="text-xl font-bold text-blue-600">SOS-I</h1>

            <span class="text-sm text-gray-600">
              {{ getUserEmail() }}
            </span>

            <!-- DASHBOARD (ADMIN) -->
            <a
              *ngIf="isAdmin()"
              routerLink="/dashboard"
              routerLinkActive="font-bold underline"
              class="text-sm text-blue-600 hover:underline cursor-pointer">
              Dashboard
            </a>

            <!-- USUÁRIOS (ADMIN) -->
            <a
              *ngIf="isAdmin()"
              routerLink="/usuarios"
              routerLinkActive="font-bold underline"
              class="text-sm text-blue-600 hover:underline cursor-pointer">
              Usuários
            </a>
          </div>

          <!-- DIREITA -->
          <div class="flex items-center space-x-4">
            <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {{ getUserRole() }}
            </span>

            <button
              (click)="logout()"
              class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
              Sair
            </button>
          </div>

        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  isAdmin(): boolean {
    return this.authService.hasRole('ADMIN');
  }

  getUserEmail(): string {
    return this.authService.getUserEmail();
  }

  getUserRole(): string {
    return this.authService.getUserRole();
  }

  logout(): void {
    if (confirm('Deseja realmente sair?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}
