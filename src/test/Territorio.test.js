import { describe, it, expect } from 'vitest';
import { datosUbicacion, buscarRegion } from '../data/territorio';

describe('datos de regiones y comunas de Chile', () => {
    it('incluye las 16 regiones con sus comunas', () => {
        expect(datosUbicacion).toHaveLength(16);
        datosUbicacion.forEach((r) => expect(r.comunas.length).toBeGreaterThan(0));
        const total = datosUbicacion.reduce((suma, r) => suma + r.comunas.length, 0);
        expect(total).toBe(346);
    });

    it('entrega las comunas de cada región ordenadas alfabéticamente', () => {
        const arica = datosUbicacion.find((r) => r.region === 'Arica y Parinacota');
        expect(arica.comunas).toEqual(['Arica', 'Camarones', 'General Lagos', 'Putre']);
    });

    it('encuentra una región aunque el nombre guardado esté abreviado', () => {
        expect(buscarRegion('Metropolitana').region).toBe('Región Metropolitana de Santiago');
        expect(buscarRegion('Metropolitana de Santiago').region).toBe('Región Metropolitana de Santiago');
    });

    it('devuelve null si la región no existe o viene vacía', () => {
        expect(buscarRegion('Atlántida')).toBeNull();
        expect(buscarRegion('')).toBeNull();
    });
});
