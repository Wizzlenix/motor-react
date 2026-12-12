import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductoCarta from '../components/ProductoCarta';
import Reveal from '../components/Reveal';
import CatalogoService from '../services/CatalogoService';
import { categoriasTienda, normalizar, nombreCategoria } from '../data/categoriasTienda';

const Categorias = () => {
    const [seleccionada, setSeleccionada] = useState(null);
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        CatalogoService.obtenerProductos()
            .then(data => setProductos(data || []))
            .catch(() => setProductos([]));
    }, []);

    const alternar = (nombre) => setSeleccionada(prev => (prev === nombre ? null : nombre));

    const productosCategoria = seleccionada
        ? productos.filter(p => normalizar(nombreCategoria(p)) === normalizar(seleccionada))
        : [];

    return (
        <main>
            <div className="container">
                <div className="cabecera-pagina">
                    <span className="etiqueta">Categorías</span>
                    <h1>Nuestras Categorías</h1>
                    <p>Selecciona una categoría para ver una vista previa de sus productos.</p>
                </div>

                <div className="row g-4">
                    {categoriasTienda.map((c, i) => (
                        <div className="col-12 col-sm-6 col-lg-3" key={c.nombre}>
                            <Reveal delay={i * 70}>
                                <button
                                    type="button"
                                    className={`cat-card ${seleccionada === c.nombre ? 'activa' : ''}`}
                                    onClick={() => alternar(c.nombre)}
                                    aria-pressed={seleccionada === c.nombre}
                                >
                                    <div className="cat-foto">
                                        <img src={c.img} alt={c.nombre} loading="lazy" />
                                        <i className="bi bi-check-lg cat-check"></i>
                                    </div>
                                    <div className="cat-info">
                                        <h3>{c.nombre}</h3>
                                        <p>{c.desc}</p>
                                        <span className="cat-flecha">{seleccionada === c.nombre ? 'Seleccionada' : 'Seleccionar'} <i className="bi bi-arrow-right"></i></span>
                                    </div>
                                </button>
                            </Reveal>
                        </div>
                    ))}
                </div>

                {seleccionada && (
                    <div className="panel-categoria mt-5" key={seleccionada}>
                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                            <h2 className="seccion-titulo mb-0">{seleccionada}</h2>
                            <Link to={`/productos?categoria=${encodeURIComponent(seleccionada)}`} className="btn btn-accion px-4">
                                Ver todos los productos <i className="bi bi-arrow-right ms-1"></i>
                            </Link>
                        </div>
                        {productosCategoria.length > 0 ? (
                            <div className="row g-4">
                                {productosCategoria.slice(0, 4).map(prod => (
                                    <ProductoCarta
                                        key={prod.id}
                                        id={prod.id}
                                        nombre={prod.nombre}
                                        precio={prod.precio}
                                        img={prod.img || prod.imagenUrl}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="fuente-palabras-slim mb-0" style={{ color: 'var(--c-muted)' }}>
                                Aún no hay productos publicados en esta categoría.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
};

export default Categorias;
