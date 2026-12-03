import { FeriadoApiDto } from '../dto/feriado-api.dto';
import { FeriadoClientDto } from '../dto/feriado-client.dto';
import { FeriadoMapper } from './feriado.mapper';

describe('FeriadoMapper', () => {
  const mapper = new FeriadoMapper();
  const feriadoApi = {
    date: '2026-12-25',
    title: ' Navidad ',
    type: ' Civil ',
    inalienable: true,
    extra: 'Civil e Irrenunciable',
  } satisfies FeriadoApiDto;

  it('limpia los textos y entrega solo los campos del cliente sin modificar el original', () => {
    const original = { ...feriadoApi };
    const resultado = mapper.toClient(feriadoApi, '2026-12-20');

    expect(resultado).toBeInstanceOf(FeriadoClientDto);
    expect(resultado).toEqual({
      fecha: '2026-12-25',
      nombre: 'Navidad',
      tipo: 'Civil',
      irrenunciable: true,
      diasRestantes: 5,
    });
    expect(feriadoApi).toEqual(original);
  });

  it('conserva la condición de feriado no irrenunciable', () => {
    const resultado = mapper.toClient(
      { ...feriadoApi, inalienable: false },
      '2026-12-20',
    );

    expect(resultado.irrenunciable).toBe(false);
  });

  it.each([
    ['2026-12-25', '2026-12-25', 0],
    ['2026-12-25', '2026-12-30', -5],
    ['2027-01-01', '2026-12-31', 1],
    ['2028-03-01', '2028-02-28', 2],
    ['2026-09-07', '2026-09-05', 2],
  ])('calcula los días entre %s y %s', (fecha, hoy, diasEsperados) => {
    const resultado = mapper.toClient(
      { ...feriadoApi, date: fecha },
      hoy,
    );

    expect(resultado.diasRestantes).toBe(diasEsperados);
  });
});
