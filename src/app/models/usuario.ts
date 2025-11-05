export interface Usuario {
  idUsuario?: number;
  idCliente?: number | null;
  nombreUsuario: string;
  password?: string;
  rol?: string;
}
