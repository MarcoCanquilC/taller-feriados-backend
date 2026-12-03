import axios from 'axios';
import { FeriadosService } from './feriados.service';

describe('FeriadosService', () => {
  const service = new FeriadosService();

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retorna la respuesta externa sin transformarla y limita la espera', async () => {
    const data = {
      status: 'success',
      data: [
        {
          date: '2026-12-25',
          title: ' Navidad ',
          type: 'Civil',
          inalienable: true,
          extra: 'Civil e Irrenunciable',
        },
      ],
    };
    const get = jest.spyOn(axios, 'get').mockResolvedValue({ data });

    await expect(service.getFeriados()).resolves.toBe(data);
    expect(get).toHaveBeenCalledWith('https://api.boostr.cl/holidays.json', {
      timeout: 5000,
    });
  });

  it('conserva una lista vacía válida como respuesta exitosa', async () => {
    const data = { status: 'success', data: [] };
    jest.spyOn(axios, 'get').mockResolvedValue({ data });

    await expect(service.getFeriados()).resolves.toEqual(data);
  });

  it.each([
    ['falla de conexión', new Error('ECONNREFUSED')],
    ['timeout', { code: 'ECONNABORTED' }],
    ['error HTTP 500', { response: { status: 500 } }],
    ['error HTTP 503', { response: { status: 503 } }],
  ])('devuelve el fallback ante %s', async (_caso, error) => {
    jest.spyOn(axios, 'get').mockRejectedValue(error);

    await expect(service.getFeriados()).resolves.toEqual({
      status: 'fallback',
      data: [],
    });
  });

  it.each([
    ['estado de error', { status: 'error', data: [] }],
    ['lista ausente', { status: 'success' }],
    ['lista con formato incorrecto', { status: 'success', data: {} }],
    ['respuesta nula', null],
    ['registro nulo', { status: 'success', data: [null] }],
    [
      'registro incompleto',
      { status: 'success', data: [{ date: '2026-12-25' }] },
    ],
    [
      'nombre inválido',
      {
        status: 'success',
        data: [
          {
            date: '2026-12-25',
            title: null,
            type: 'Civil',
            inalienable: true,
            extra: 'Civil',
          },
        ],
      },
    ],
    [
      'nombre vacío',
      {
        status: 'success',
        data: [
          {
            date: '2026-12-25',
            title: '  ',
            type: 'Civil',
            inalienable: true,
            extra: 'Civil',
          },
        ],
      },
    ],
    [
      'tipo inválido',
      {
        status: 'success',
        data: [
          {
            date: '2026-12-25',
            title: 'Navidad',
            type: 1,
            inalienable: true,
            extra: 'Civil',
          },
        ],
      },
    ],
    [
      'fecha imposible',
      {
        status: 'success',
        data: [
          {
            date: '2026-02-30',
            title: 'Feriado',
            type: 'Civil',
            inalienable: false,
            extra: 'Civil',
          },
        ],
      },
    ],
    [
      'fecha con formato incorrecto',
      {
        status: 'success',
        data: [
          {
            date: '25/12/2026',
            title: 'Navidad',
            type: 'Civil',
            inalienable: true,
            extra: 'Civil',
          },
        ],
      },
    ],
    [
      'booleano inválido',
      {
        status: 'success',
        data: [
          {
            date: '2026-12-25',
            title: 'Navidad',
            type: 'Civil',
            inalienable: 'false',
            extra: 'Civil',
          },
        ],
      },
    ],
  ])('devuelve el fallback ante %s', async (_caso, data) => {
    jest.spyOn(axios, 'get').mockResolvedValue({ data });

    await expect(service.getFeriados()).resolves.toEqual({
      status: 'fallback',
      data: [],
    });
  });
});
