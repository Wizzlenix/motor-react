import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminService from '../../services/AdminService';

const accesos = [
    { titulo: 'Boletas', texto: 'Gestión y seguimiento de todas las boletas de compra realizadas.', icono: 'bi-cart-check', ruta: '/admin/boletas' },
    { titulo: 'Productos', texto: 'Administrar inventario y detalles de los productos disponibles.', icono: 'bi-box-seam', ruta: '/admin/mostrarproductos' },
    { titulo: 'Categorías', texto: 'Organizar productos en categorías para facilitar su navegación.', icono: 'bi-tags', ruta: '/admin/categorias' },
    { titulo: 'Blogs', texto: 'Publicar y administrar las noticias del blog de la tienda.', icono: 'bi-newspaper', ruta: '/admin/blogs' },
    { titulo: 'Usuarios', texto: 'Gestión de cuentas de usuario y sus roles dentro del sistema.', icono: 'bi-people', ruta: '/admin/mostrarusuario' },
    { titulo: 'Reportes', texto: 'Generación de informes detallados sobre las operaciones del sistema.', icono: 'bi-bar-chart', ruta: '/admin/reportes' },
    { titulo: 'Perfil', texto: 'Administración de la información personal y configuraciones de cuenta.', icono: 'bi-person', ruta: '/admin/perfil' },
    { titulo: 'Tienda', texto: 'Visualiza tu tienda en tiempo real, visualiza los reportes de los usuarios.', icono: 'bi-shop', ruta: '/' }
];

const InicioAdmin = () => {
    const [metricas, setMetricas] = useState({
        totalCompras: 0, ingresosTotales: 0, productosInventario: 0,
        stockTotalUnidades: 0, usuariosRegistrados: 0, productosCriticosAlerta: 0
    });
    const [error, setError] = useState('');

    useEffect(() => {
        AdminService.obtenerMetricasDashboard()
            .then(setMetricas)
            .catch(() => setError('No se pudieron cargar las métricas.'));
    }, []);

    const resumen = [
        { titulo: 'Compras', valor: metricas.totalCompras, pie: 'Ingresos totales:', dato: `CLP$${Number(metricas.ingresosTotales).toLocaleString('es-CL')}`, icono: 'bi-cart4' },
        { titulo: 'Productos', valor: metricas.productosInventario, pie: 'Inventario actual:', dato: metricas.stockTotalUnidades, icono: 'bi-box-seam' },
        { titulo: 'Usuarios', valor: metricas.usuariosRegistrados, pie: 'Productos en stock crítico:', dato: metricas.productosCriticosAlerta, icono: 'bi-people-fill' }
    ];

    return (
        <main className="col-12 col-md-9 col-xl-10 p-4 p-xl-5 admin-contenido-principal">
            <h1 className="fs-2 fw-bold mb-0 admin-titulo-pagina">Dashboard</h1>
            <p className="text-muted mb-4">Resumen de las actividades diarias</p>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row g-4 mb-5">
                {resumen.map((r) => (
                    <div key={r.titulo} className="col-12 col-md-4">
                        <div className="admin-kpi">
                            <span className="admin-kpi-icono"><i className={`bi ${r.icono}`}></i></span>
                            <div className="admin-kpi-titulo">{r.titulo}</div>
                            <div className="admin-kpi-valor">{r.valor}</div>
                            <div className="admin-kpi-pie">{r.pie} <strong>{r.dato}</strong></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                {accesos.map((a) => (
                    <div key={a.titulo} className="col-12 col-sm-6 col-xl-3">
                        <Link to={a.ruta} className="admin-acceso">
                            <i className={`bi ${a.icono}`}></i>
                            <h6>{a.titulo}</h6>
                            <p>{a.texto}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default InicioAdmin;
