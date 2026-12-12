import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductoCarta';
import CatalogoService from '../services/CatalogoService';
import { normalizar, nombreCategoria } from '../data/categoriasTienda';

const Productos = () => {
    const [productos, setProductos] = useState([]);
    const [params] = useSearchParams();
    const filtroCategoria = params.get('categoria') || '';
    const filtroBuscar = params.get('buscar') || '';

    useEffect(() => {
        CatalogoService.obtenerProductos()
            .then((data) => {
                setProductos(data || []);
            })
            .catch(() => {
                setProductos([]);
            });
    }, []);

    const visibles = productos.filter(p =>
        (!filtroCategoria || normalizar(nombreCategoria(p)) === normalizar(filtroCategoria)) &&
        (!filtroBuscar || normalizar(`${p.nombre} ${p.desc || p.descripcion || ''}`).includes(normalizar(filtroBuscar)))
    );

    return (
        <main>
            <article>
                <div className="container mt-5">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h2 className="fuente-palabras text-white mb-0">{filtroCategoria || 'Catálogo disponible'}{filtroBuscar ? ` · "${filtroBuscar}"` : ''}</h2>
                        <Link to={filtroCategoria || filtroBuscar ? '/productos' : '/'} className="btn boton-reini">
                            {filtroCategoria || filtroBuscar ? 'Quitar filtro' : 'Regresar'}
                        </Link>
                    </div>
                    
                    {visibles.length === 0 && (
                        <p className="fuente-palabras-slim" style={{ color: 'var(--c-muted)' }}>No encontramos productos con ese filtro.</p>
                    )}
                    <div className="row g-4 mb-5">
                        {visibles.map((prod) => (
                            <ProductCard 
                                key={prod.id}
                                id={prod.id}
                                nombre={prod.nombre}
                                precio={prod.precio}
                                img={prod.img || prod.imagenUrl}
                            />
                        ))}
                    </div>
                </div>
            </article>
        </main>
    );
};

export default Productos;
