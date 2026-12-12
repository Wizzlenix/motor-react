import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { TIENDA } from '../config/tienda';

const Footer = () => {
    const location = useLocation();

    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <footer className="footer-estilo">
            <div className="container">
                <div className="row g-4">
                    <div className="col-12 col-lg-4">
                        <Logo size={40} />
                        <p className="fuente-palabras-slim mt-3" style={{ color: 'var(--c-muted)', maxWidth: 320 }}>
                            {TIENDA.eslogan}.
                        </p>
                        <div className="pagos mt-3">
                            <img src="/img/Visa-Logo.png" alt="Visa" height="34" />
                            <img src="/img/MasterCard_Logo.webp" alt="Mastercard" height="34" />
                            <img src="/img/mercado-pago-1.svg" alt="Mercado Pago" height="34" />
                        </div>
                    </div>
                    <div className="col-6 col-lg-2">
                        <h6>Tienda</h6>
                        <Link className="footer-link" to="/categorias">Categorías</Link>
                        <Link className="footer-link" to="/productos">Catálogo</Link>
                        <Link className="footer-link" to="/ofertas">Ofertas</Link>
                    </div>
                    <div className="col-6 col-lg-2">
                        <h6>Empresa</h6>
                        <Link className="footer-link" to="/nosotros">Nosotros</Link>
                        <Link className="footer-link" to="/blogs">Blogs</Link>
                        <Link className="footer-link" to="/contacto">Contacto</Link>
                    </div>
                    <div className="col-12 col-lg-4">
                        <h6>Quieres recibir ofertas en tu mail?</h6>
                        <form className="footer-form">
                            <input type="email" placeholder="Ingresa Email" required />
                            <button className="btn boton-reini" type="submit">Únete</button>
                        </form>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
