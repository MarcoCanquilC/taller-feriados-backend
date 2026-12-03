import { FeriadosController } from './feriados.controller';
import { FeriadosService } from './feriados.service';

describe('FeriadosController', () => {
  const service = new FeriadosService();
  const controller = new FeriadosController(service);

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('transforma los feriados usando la fecha de Chile aunque UTC ya esté en el día siguiente', async () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-21T01:00:00Z'));
    jest.spyOn(service, 'getFeriados').mockResolvedValue({
      status: 'success',
      data: [{
        date: '2026-12-25',
        title: ' Navidad ',
        type: ' Civil ',
        inalienable: true,
        extra: 'Civil e Irrenunciable',
      }],
    });

    await expect(controller.getFeriados()).resolves.toEqual({
      datos: [{
        fecha: '2026-12-25',
        nombre: 'Navidad',
        tipo: 'Civil',
        irrenunciable: true,
        diasRestantes: 5,
      }],
      degradado: false,
      mensaje: '',
    });
  });

  it('entrega un mensaje y una lista vacía ante el fallback del servicio', async () => {
    jest.spyOn(service, 'getFeriados').mockResolvedValue({
      status: 'fallback',
      data: [],
    });

    await expect(controller.getFeriados()).resolves.toEqual({
      datos: [],
      degradado: true,
      mensaje: 'No fue posible consultar los feriados.',
    });
  });

  it('distingue una lista vacía válida de una falla externa', async () => {
    jest.spyOn(service, 'getFeriados').mockResolvedValue({
      status: 'success',
      data: [],
    });

    await expect(controller.getFeriados()).resolves.toEqual({
      datos: [],
      degradado: false,
      mensaje: '',
    });
  });
});
