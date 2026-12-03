import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import axios from 'axios';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('Feriados (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/feriados conecta servicio y mapper y omite los campos externos', async () => {
    jest.spyOn(axios, 'get').mockResolvedValue({
      data: {
        status: 'success',
        data: [
          {
            date: '2026-12-25',
            title: ' Navidad ',
            type: ' Civil ',
            inalienable: true,
            extra: 'Civil e Irrenunciable',
          },
        ],
      },
    });

    const response = await request(app.getHttpServer())
      .get('/api/feriados')
      .expect(200);

    expect(response.body).toEqual({
      datos: [
        {
          fecha: '2026-12-25',
          nombre: 'Navidad',
          tipo: 'Civil',
          irrenunciable: true,
          diasRestantes: expect.any(Number),
        },
      ],
      degradado: false,
      mensaje: '',
    });
  });

  it('GET /api/feriados devuelve HTTP 200 y fallback estructurado si la API falla', async () => {
    jest.spyOn(axios, 'get').mockRejectedValue(new Error('ECONNREFUSED'));

    await request(app.getHttpServer()).get('/api/feriados').expect(200).expect({
      datos: [],
      degradado: true,
      mensaje: 'No fue posible consultar los feriados.',
    });
  });

  it('GET /api/feriados degrada registros inválidos sin provocar un error 500 en el mapper', async () => {
    jest.spyOn(axios, 'get').mockResolvedValue({
      data: { status: 'success', data: [{ date: '2026-12-25', title: null }] },
    });

    await request(app.getHttpServer()).get('/api/feriados').expect(200).expect({
      datos: [],
      degradado: true,
      mensaje: 'No fue posible consultar los feriados.',
    });
  });
});
