import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductoCarta from '../components/ProductoCarta';
import Reveal from '../components/Reveal';
import HeroCarrusel from '../components/HeroCarrusel';
import CatalogoService from '../services/CatalogoService';
import { categoriasTienda, normalizar, nombreCategoria } from '../data/categoriasTienda';
import { TIENDA } from '../config/tienda';

const Home = () => {
    const [productos, setProductos] = useState([]);
    const [buscar, setBuscar] = useState('');
    const [categoria, setCategoria] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        CatalogoService.obtenerProductos()
            .then(data => {
                setProductos(data || []);
            })
            .catch(() => {
                setProductos([]);
            });
    }, []);

    const destacados = productos.slice(0, 8);

    const ofertas = productos.filter(p => (p.esOferta || p.oferta) && (p.imagenUrl || p.img));
    const baseSlides = ofertas.length > 0
        ? ofertas.slice(0, 6)
        : productos.filter(p => p.imagenUrl || p.img).slice(0, 6);

    const slides = baseSlides.length > 0
        ? baseSlides.map(p => ({
            id: p.id,
            img: p.imagenUrl || p.img,
            titulo: p.nombre,
            etiqueta: nombreCategoria(p) || 'Destacado',
            texto: `Desde CLP$${p.precioOferta || p.precio}`,
            to: `/detalleprod/${p.id}`,
        }))
        : [
            { id: 'p1', img: '/img/productos/FRE-001.jpg', titulo: 'Pastillas de Freno Cerámicas Delanteras', etiqueta: 'Frenos', to: '/productos?categoria=Frenos' },
            { id: 'p2', img: '/img/productos/ACE-001.jpg', titulo: 'Aceite Sintético 5W-30 4L', etiqueta: 'Aceites y Fluidos', to: '/productos?categoria=Aceites%20y%20Fluidos' },
            { id: 'p3', img: '/img/productos/NEU-002.jpg', titulo: 'Neumático 205/55 R16 All-Season', etiqueta: 'Neumáticos', to: '/productos?categoria=Neum%C3%A1ticos' },
            { id: 'p4', img: '/img/productos/ILU-001.jpg', titulo: 'Kit Ampolletas LED H7 (par)', etiqueta: 'Iluminación', to: '/productos?categoria=Iluminaci%C3%B3n' },
        ];

    const handleBuscar = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (buscar.trim()) params.set('buscar', buscar.trim());
        if (categoria) params.set('categoria', categoria);
        navigate(`/productos${params.toString() ? '?' + params.toString() : ''}`);
    };

    return (
        <main>
            <section className="hero">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="etiqueta">Bienvenido a {TIENDA.nombre}</span>
                            <h1>Todo para tu auto, <span>en un solo lugar</span></h1>
                            <p className="lead">
                                Repuestos, lubricantes y accesorios de calidad. Encuentra la pieza exacta y mantén tu auto en su mejor momento.
                            </p>
                            <form className="buscador-hero mt-4" onSubmit={handleBuscar}>
                                <input
                                    type="text"
                                    placeholder="Busca repuestos, marcas o modelos..."
                                    aria-label="Buscar productos"
                                    value={buscar}
                                    onChange={(e) => setBuscar(e.target.value)}
                                />
                                <select aria-label="Categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                                    <option value="">Todas las categorías</option>
                                    {categoriasTienda.map(c => <option key={c.nombre} value={c.nombre}>{c.nombre}</option>)}
                                </select>
                                <button type="submit" className="btn boton-reini px-4">
                                    <i className="bi bi-search me-2"></i>Buscar
                                </button>
                            </form>
                            <div className="d-flex flex-wrap gap-3 mt-4">
                                <Link to="/productos" className="btn btn-accion px-4 py-2">Ver catálogo</Link>
                                <Link to="/ofertas" className="btn btn-borde px-4 py-2">Ver ofertas</Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <HeroCarrusel slides={slides} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="seccion">
                <div className="container">
                    <Reveal>
                        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
                            <div>
                                <h2 className="seccion-titulo">Compra por categoría</h2>
                                <p className="seccion-sub mb-0">Encuentra rápido lo que tu auto necesita.</p>
                            </div>
                            <Link to="/categorias" className="btn btn-borde">Ver todas <i className="bi bi-arrow-right ms-1"></i></Link>
                        </div>
                    </Reveal>
                    <div className="row g-3">
                        {categoriasTienda.map((c, i) => (
                            <div className="col-6 col-md-3" key={c.nombre}>
                                <Reveal delay={i * 60}>
                                    <Link to={`/productos?categoria=${encodeURIComponent(c.nombre)}`} className="mini-cat">
                                        <img src={c.img} alt={c.nombre} loading="lazy" />
                                        <span className="mini-cat-nombre">{c.nombre}</span>
                                    </Link>
                                </Reveal>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="seccion">
                <div className="container">
                    <Reveal>
                        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
                            <div>
                                <h2 className="seccion-titulo">Productos destacados</h2>
                                <p className="seccion-sub mb-0">Lo más buscado por nuestros clientes.</p>
                            </div>
                            <Link to="/productos" className="btn btn-borde">Explorar todo <i className="bi bi-arrow-right ms-1"></i></Link>
                        </div>
                    </Reveal>
                    <div className="row g-4">
                        {destacados.map((prod) => (
                            <ProductoCarta
                                key={prod.id}
                                id={prod.id}
                                nombre={prod.nombre}
                                precio={prod.precio}
                                img={prod.img || prod.imagenUrl}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="container pb-5">
                <Reveal>
                    <div className="banner-oferta">
                        <h2>¡OFERTAS QUE NO TE PUEDES PERDER!</h2>
                        <Link to="/ofertas" className="btn btn-blanco btn-grande">VER OFERTAS <i className="bi bi-arrow-right ms-2"></i></Link>
                    </div>
                </Reveal>
            </section>
        </main>
    );
};

export default Home;
