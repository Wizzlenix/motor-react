export const categoriasTienda = [
    { nombre: 'Seguridad y Eléctrico', img: '/img/productos/ACC-006.jpg', icono: 'bi-battery-charging', desc: 'Baterías, cargadores, escáneres y seguridad para tu auto.' },
    { nombre: 'Motor', img: '/img/categorias/motor.jpg', icono: 'bi-gear-wide-connected', desc: 'Filtros, bujías, correas y todo para el corazón del auto.' },
    { nombre: 'Frenos', img: '/img/categorias/frenos.jpg', icono: 'bi-disc', desc: 'Pastillas, discos y líquidos para frenar con seguridad.' },
    { nombre: 'Suspensión', img: '/img/categorias/suspension.jpg', icono: 'bi-arrow-down-up', desc: 'Amortiguadores, resortes y dirección para un andar firme.' },
    { nombre: 'Neumáticos', img: '/img/categorias/neumaticos.jpg', icono: 'bi-record-circle', desc: 'Neumáticos y llantas para cada tipo de camino.' },
    { nombre: 'Iluminación', img: '/img/categorias/iluminacion.jpg', icono: 'bi-lightbulb-fill', desc: 'Faros, ampolletas y luces LED para ver y ser visto.' },
    { nombre: 'Aceites y Fluidos', img: '/img/categorias/aceites.jpg', icono: 'bi-droplet-half', desc: 'Lubricantes, refrigerantes y aditivos de calidad.' },
    { nombre: 'Accesorios', img: '/img/categorias/accesorios.jpg', icono: 'bi-stars', desc: 'Detalles, protección y confort para tu vehículo.' },
];

export const normalizar = (t = '') =>
    String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const nombreCategoria = (prod) => prod?.categoria?.nombre || prod?.categoria || '';
