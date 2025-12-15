import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user: any = null;

login(email: string, senha: string) {
  if(email.includes('admin')) this.user = { email, role: 'ADMIN' };
  else if(email.includes('tecnico')) this.user = { email, role: 'TECNICO' };
  else this.user = { email, role: 'OPERADOR' };
  return this.user;
}
  isAuthenticated(): boolean {
    return !!this.user;
  }
  getUserRole() {
    return this.user?.role;
  }
}
