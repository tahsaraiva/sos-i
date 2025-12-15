export type Role = 'ADMIN' | 'TECNICO' | 'OPERADOR';

export interface User {
  id: number;
  nome: string;
  email: string;
  senha: string;
  role: Role;
  ativo: boolean;
}
