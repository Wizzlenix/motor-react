import React, { useState, useEffect } from 'react';
import CatalogoService from '../services/CatalogoService';
import Reveal from '../components/Reveal';

const blogRespaldo = [{
    id: 'demo-1',
    titulo: 'Mantención preventiva: lo básico para cuidar tu auto',
    autor: 'Equipo MotorHub',
    fechaPublicacion: '2026-11-02',
    resumen: 'Revisar aceite, filtros, frenos y presión de neumáticos a tiempo alarga la vida útil de tu motor y evita fallas inesperadas.',
    contenido: 'Llevar al día la mantención preventiva es la forma más económica de cuidar tu vehículo. Revisa periódicamente el nivel y estado del aceite, reemplaza los filtros según el kilometraje recomendado y verifica el desgaste de pastillas y neumáticos antes de salir a carretera.',
    imagenUrl: '/img/blog/blog-1.jpg',
}];

const ImagenBlog = ({ b }) => {
    const [falla, setFalla] = useState(false);
    return b.imagenUrl && !falla
        ? <img src={b.imagenUrl} alt={b.titulo} onError={() => setFalla(true)} />
        : <i className="bi bi-newspaper blog-icono"></i>;
};

const MetaBlog = ({ b }) => (
    <div className="blog-meta">
        <i className="bi bi-person-circle me-1"></i>{b.autor || 'Admin'}
        {b.fechaPublicacion ? <span> · <i className="bi bi-calendar3 me-1"></i>{b.fechaPublicacion}</span> : null}
    </div>
);

const TarjetaBlog = ({ b, destacado = false, onAbrir }) => (
    <article
        className={`blog-card blog-clicable ${destacado ? 'blog-destacado' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => onAbrir(b)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAbrir(b); } }}
    >
        <div className="blog-img"><ImagenBlog b={b} /></div>
        <div className="cuerpo">
            <MetaBlog b={b} />
            <h3>{b.titulo}</h3>
            <p>{b.resumen || (b.contenido ? b.contenido.substring(0, 160) + '...' : '')}</p>
            <div className="mt-auto">
                <span className="btn boton-reini mt-2 px-4">Leer más <i className="bi bi-arrows-fullscreen ms-1"></i></span>
            </div>
        </div>
    </article>
);

const ModalBlog = ({ b, onCerrar }) => {
    useEffect(() => {
        const alTecla = (e) => { if (e.key === 'Escape') onCerrar(); };
        document.addEventListener('keydown', alTecla);
        const overflowPrevio = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', alTecla);
            document.body.style.overflow = overflowPrevio;
        };
    }, [onCerrar]);

    return (
        <div className="blog-modal-fondo" onClick={onCerrar}>
            <div className="blog-modal" role="dialog" aria-modal="true" aria-label={b.titulo} onClick={(e) => e.stopPropagation()}>
                <button type="button" className="blog-modal-cerrar" onClick={onCerrar} aria-label="Cerrar">
                    <i className="bi bi-x-lg"></i>
                </button>
                <div className="blog-modal-img"><ImagenBlog b={b} /></div>
                <div className="blog-modal-cuerpo">
                    <MetaBlog b={b} />
                    <h2>{b.titulo}</h2>
                    {String(b.contenido || '').split('\n').map((parrafo, i) => (
                        parrafo.trim() ? <p key={i}>{parrafo}</p> : null
                    ))}
                </div>
            </div>
        </div>
    );
};

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [abierto, setAbierto] = useState(null);

    useEffect(() => {
        CatalogoService.obtenerBlogs()
            .then(data => setBlogs(data || []))
            .catch(() => {});
    }, []);

    const lista = blogs.length > 0 ? blogs : blogRespaldo;
    const [principal, ...resto] = lista;

    return (
        <main>
            <div className="container pb-5">
                <div className="cabecera-pagina">
                    <span className="etiqueta">Noticias</span>
                    <h1>Blogs</h1>
                    <p>Novedades, datos curiosos y consejos de nuestro equipo.</p>
                </div>

                <Reveal>
                    <TarjetaBlog b={principal} destacado onAbrir={setAbierto} />
                </Reveal>

                {resto.length > 0 && (
                    <div className="row g-4 mt-1">
                        {resto.map((b, i) => (
                            <div className="col-12 col-md-6 col-lg-4" key={b.id}>
                                <Reveal delay={i * 80} className="h-100">
                                    <TarjetaBlog b={b} onAbrir={setAbierto} />
                                </Reveal>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {abierto && <ModalBlog b={abierto} onCerrar={() => setAbierto(null)} />}
        </main>
    );
};

export default Blogs;
