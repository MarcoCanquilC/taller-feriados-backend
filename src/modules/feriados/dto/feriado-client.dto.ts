export class FeriadoClientDto {
  fecha: string;
  nombre: string;
  tipo: string;
  irrenunciable: boolean;
  diasRestantes: number;
}

export class FeriadosClientResponseDto {
  datos: FeriadoClientDto[];
  degradado: boolean;
  mensaje: string;
}
