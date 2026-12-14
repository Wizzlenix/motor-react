import territorio from './territoriochile.json';

const ordenar = (lista) => [...lista].sort((a, b) => a.localeCompare(b, 'es'));

export const datosUbicacion = territorio.map((r) => ({
    region: r.nombre,
    comunas: ordenar(r.provincias.flatMap((p) => p.comunas.map((c) => c.nombre)))
}));

const normalizar = (texto) =>
    String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/^region( del?)?\s+/i, '')
        .trim()
        .toLowerCase();

export const buscarRegion = (nombre) => {
    const buscado = normalizar(nombre);
    if (!buscado) return null;
    return (
        datosUbicacion.find((r) => normalizar(r.region) === buscado) ||
        datosUbicacion.find((r) => normalizar(r.region).includes(buscado) || buscado.includes(normalizar(r.region))) ||
        null
    );
};
