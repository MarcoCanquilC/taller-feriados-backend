import { FeriadoApiDto } from '../dto/feriado-api.dto';
import { FeriadoClientDto } from '../dto/feriado-client.dto';

export class FeriadoMapper {
  toClient(
    feriadoApi: FeriadoApiDto,
    fechaActual: string,
  ): FeriadoClientDto {
    const feriado = new FeriadoClientDto();

    feriado.fecha = feriadoApi.date;
    feriado.nombre = feriadoApi.title.trim();
    feriado.tipo = feriadoApi.type.trim();
    feriado.irrenunciable = feriadoApi.inalienable;

    const fechaFeriado = Date.parse(
      `${feriadoApi.date}T00:00:00Z`,
    );

    const fechaHoy = Date.parse(
      `${fechaActual}T00:00:00Z`,
    );

    const milisegundosPorDia = 24 * 60 * 60 * 1000;

    feriado.diasRestantes = Math.round(
      (fechaFeriado - fechaHoy) / milisegundosPorDia,
    );

    return feriado;
  }
}
