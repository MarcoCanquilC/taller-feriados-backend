import { Controller, Get } from '@nestjs/common';
import { FeriadosClientResponseDto } from './dto/feriado-client.dto';
import { FeriadoMapper } from './mapper/feriado.mapper';
import { FeriadosService } from './feriados.service';

@Controller('api/feriados')
export class FeriadosController {
  constructor(
    private readonly feriadosService: FeriadosService,
  ) {}

  @Get()
  async getFeriados(): Promise<FeriadosClientResponseDto> {
    const respuesta = await this.feriadosService.getFeriados();

    if (respuesta.status === 'fallback') {
      return {
        datos: [],
        degradado: true,
        mensaje: 'No fue posible consultar los feriados.',
      };
    }

    const partes = new Intl.DateTimeFormat('es-CL', {
      timeZone: 'America/Santiago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());

    const anio = partes.find((parte) => parte.type === 'year')!.value;
    const mes = partes.find((parte) => parte.type === 'month')!.value;
    const dia = partes.find((parte) => parte.type === 'day')!.value;

    const fechaActual = `${anio}-${mes}-${dia}`;

    const mapper = new FeriadoMapper();

    const datos = respuesta.data.map((feriadoApi) =>
      mapper.toClient(feriadoApi, fechaActual),
    );

    return {
      datos,
      degradado: false,
      mensaje: '',
    };
  }
}
