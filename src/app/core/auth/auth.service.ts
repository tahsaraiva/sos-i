import { Injectable } from '@angular/core';
import { Route } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USER_KEY = 'currentUser';

  constructor() {
    // Carrega o usuário do localStorage ao iniciar o serviço
    this.loadUserFromStorage();
  }

  /**
   * Faz login do usuário e salva no localStorage
   */
  login(email: string, senha: string) {
    let user: any;
    
    // Lógica de autenticação mock baseada no email
    if (email.includes('admin')) {
      user = { email, role: 'ADMIN' };
    } else if (email.includes('tecnico')) {
      user = { email, role: 'TECNICO' };
    } else {
      user = { email, role: 'OPERADOR' };
    }

    // Salva no localStorage
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    
    console.log('✅ Login realizado:', user);
    return user;
  }

  /**
   * Faz logout e limpa o localStorage
   */
  logout(): void {
    localStorage.removeItem(this.USER_KEY);
    console.log('🚪 Logout realizado');
  }

  /**
   * Verifica se o usuário está autenticado
   */
  isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    const isAuth = !!user;
    console.log('🔍 isAuthenticated:', isAuth, user);
    return isAuth;
  }

  /**
   * Retorna o role do usuário atual
   */
  getUserRole(): string {
    const user = this.getCurrentUser();
    const role = user?.role || '';
    console.log('🔍 getUserRole:', role);
    return role;
  }

  /**
   * Retorna o usuário atual do localStorage
   */
  getCurrentUser(): any {
    const userJson = localStorage.getItem(this.USER_KEY);
    if (!userJson) return null;
    
    try {
      return JSON.parse(userJson);
    } catch (error) {
      console.error('Erro ao parsear usuário do localStorage:', error);
      return null;
    }
  }

  /**
   * Retorna o email do usuário atual
   */
  getUserEmail(): string {
    return this.getCurrentUser()?.email || '';
  }

  /**
   * Carrega o usuário do localStorage (chamado no constructor)
   */
  private loadUserFromStorage(): void {
    const user = this.getCurrentUser();
    if (user) {
      console.log('Usuário carregado do localStorage:', user);
    }
  }

  /**
   * Verifica se o usuário tem um role específico
   */
  hasRole(role: string): boolean {
    return this.getUserRole() === role;
  }

  /**
   * Verifica se o usuário tem pelo menos um dos roles fornecidos
   */
  hasAnyRole(roles: string[]): boolean {
    const userRole = this.getUserRole();
    return roles.includes(userRole);
  }
}
