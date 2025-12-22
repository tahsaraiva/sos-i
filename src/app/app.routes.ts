import { Routes } from '@angular/router';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AbrirOsComponent } from './pages/abrir-os/abrir-os.component';
import { MinhasOsComponent } from './pages/minhas-os/minhas-os.component';
import { GerenciarOsComponent } from './pages/gerenciar-os/gerenciar-os.component';
import { ListaOsComponent } from './pages/lista-os/lista-os.component';
import { ExecucaoOsComponent } from './pages/execucao-os/execucao-os.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';

// Shared
import { AccessDeniedComponent } from './shared/components/access-denied/access-denied.component';

// Guards
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';

export const routes: Routes = [

  // Login e acesso negado
  { path: 'login', component: LoginComponent },
  { path: 'access-denied', component: AccessDeniedComponent },

  // Dashboard (ADMIN)
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] }
  },

  // Usuários (ADMIN)
  {
    path: 'usuarios',
    component: UsuariosComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] }
  },

  // Abrir OS (OPERADOR)
  {
    path: 'abrir-os',
    component: AbrirOsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['OPERADOR'] }
  },

  // Minhas OS (TECNICO)
  {
    path: 'minhas-os',
    component: MinhasOsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['TECNICO'] }
  },

  // Gerenciar OS (ADMIN e TECNICO)
  {
    path: 'gerenciar-os',
    component: GerenciarOsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TECNICO'] }
  },

  // Lista OS (todos)
  {
    path: 'lista-os',
    component: ListaOsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TECNICO', 'OPERADOR'] }
  },

  // Execução OS (TECNICO)
  {
    path: 'execucao-os',
    component: ExecucaoOsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['TECNICO'] }
  },

  // Redirecionamentos
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
