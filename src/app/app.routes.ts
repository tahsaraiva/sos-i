import { Routes } from '@angular/router';

// Components
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AbrirOsComponent } from './pages/abrir-os/abrir-os.component';
import { MinhasOsComponent } from './pages/minhas-os/minhas-os.component';
import { GerenciarOsComponent } from './pages/gerenciar-os/gerenciar-os.component';
import { AccessDeniedComponent } from './shared/components/access-denied/access-denied.component';
import { ListaOsComponent } from './pages/lista-os/lista-os.component';
// Guards
import { AuthGuard } from './core/auth/auth.guard';
import { RoleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'lista-os', component: ListaOsComponent },
  { path: 'access-denied', component: AccessDeniedComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } },
  { path: 'abrir-os', component: AbrirOsComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['OPERADOR'] } },
  { path: 'minhas-os', component: MinhasOsComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['TECNICO'] } },
  { path: 'gerenciar-os', component: GerenciarOsComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN', 'TECNICO'] } },
  { path: '**', redirectTo: 'login' }
];
