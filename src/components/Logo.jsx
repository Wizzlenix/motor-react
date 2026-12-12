import React from 'react';
import { TIENDA } from '../config/tienda';

const Logo = ({ size = 40, mostrarTexto = true }) => (
    <span className="logo-marca d-inline-flex align-items-center gap-2">
        <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={TIENDA.nombre}>
            <defs>
                <linearGradient id="lg-marca" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fb923c" />
                    <stop offset="1" stopColor="#ea580c" />
                </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill="url(#lg-marca)" />
            <circle cx="24" cy="24" r="12" fill="none" stroke="#0b1324" strokeWidth="3.5" />
            <circle cx="24" cy="24" r="3.5" fill="#0b1324" />
            <path d="M24 12v5M24 31v5M12 24h5M31 24h5" stroke="#0b1324" strokeWidth="3" strokeLinecap="round" />
        </svg>
        {mostrarTexto && <span className="logo-texto">{TIENDA.nombre}</span>}
    </span>
);

export default Logo;
