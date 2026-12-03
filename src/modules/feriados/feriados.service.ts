import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { FeriadoApiDto, FeriadosApiResponseDto } from './dto/feriado-api.dto';

@Injectable()
export class FeriadosService {
  async getFeriados(): Promise<FeriadosApiResponseDto> {
    try {
      const response = await axios.get<FeriadosApiResponseDto>(
        'https://api.boostr.cl/holidays.json',
        { timeout: 5000 },
      );

      const respuesta = response.data;

      if (
        respuesta?.status === 'success' &&
        Array.isArray(respuesta.data) &&
        respuesta.data.every((feriado) => this.esFeriadoValido(feriado))
      ) {
        return respuesta;
      }
    } catch {
      // Ante una falla de la API, se devuelve el fallback de abajo.
    }

    return {
      status: 'fallback',
      data: [],
    };
  }

  private esFeriadoValido(feriado: unknown): boolean {
    if (typeof feriado !== 'object' || feriado === null) return false;

    const dato = feriado as Partial<FeriadoApiDto>;

    if (
      typeof dato.date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dato.date) ||
      typeof dato.title !== 'string' ||
      !dato.title.trim() ||
      typeof dato.type !== 'string' ||
      !dato.type.trim() ||
      typeof dato.inalienable !== 'boolean'
    ) {
      return false;
    }

    const fecha = Date.parse(`${dato.date}T00:00:00Z`);
    return (
      Number.isFinite(fecha) &&
      new Date(fecha).toISOString().slice(0, 10) === dato.date
    );
  }
}
