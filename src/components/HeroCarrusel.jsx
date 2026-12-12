import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const HeroCarrusel = ({ slides = [], intervalo = 5000 }) => {
    const [actual, setActual] = useState(0);
    const [pausa, setPausa] = useState(false);
    const total = slides.length;

    const ir = useCallback((i) => setActual(((i % total) + total) % total), [total]);

    useEffect(() => {
        if (total < 2 || pausa) return undefined;
        if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const t = setInterval(() => setActual((a) => (a + 1) % total), intervalo);
        return () => clearInterval(t);
    }, [total, pausa, intervalo]);

    if (total === 0) return null;

    return (
        <div
            className="carrusel"
            aria-roledescription="carrusel"
            onMouseEnter={() => setPausa(true)}
            onMouseLeave={() => setPausa(false)}
            onFocus={() => setPausa(true)}
            onBlur={() => setPausa(false)}
        >
            {slides.map((s, i) => (
                <div key={s.id ?? i} className={`carrusel-slide ${i === actual ? 'activo' : ''}`} aria-hidden={i !== actual}>
                    <img
                        src={s.img}
                        alt={s.titulo}
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/img/tiendaplaceholde.png'; }}
                    />
                    <div className="carrusel-caption">
                        <span className="carrusel-tag">{s.etiqueta}</span>
                        <h3>{s.titulo}</h3>
                        {s.texto && <p>{s.texto}</p>}
                        <Link to={s.to} className="btn boton-reini px-4" tabIndex={i === actual ? 0 : -1}>Ver detalle</Link>
                    </div>
                </div>
            ))}

            {total > 1 && (
                <>
                    <button type="button" className="carrusel-flecha izq" onClick={() => ir(actual - 1)} aria-label="Anterior">
                        <i className="bi bi-chevron-left"></i>
                    </button>
                    <button type="button" className="carrusel-flecha der" onClick={() => ir(actual + 1)} aria-label="Siguiente">
                        <i className="bi bi-chevron-right"></i>
                    </button>
                    <div className="carrusel-puntos">
                        {slides.map((s, i) => (
                            <button
                                key={s.id ?? i}
                                type="button"
                                className={i === actual ? 'activo' : ''}
                                onClick={() => ir(i)}
                                aria-label={`Ir a la diapositiva ${i + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default HeroCarrusel;
