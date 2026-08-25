export type TipoUsuario = 'idoso' | 'cuidador';

export interface Usuario {
    id: string;
    tipo: TipoUsuario;
    nome: string;
    email?: string;
    telefone?: string;
    relacao?: string;
    consentimentoLgpd: boolean;
}
