import React, { useState } from 'react';
import ContactoService from '../services/ContactoService';

const Contacto = () => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [mensaje, setMensaje] = useState('');
    
    const [errorNombre, setErrorNombre] = useState('');
    const [errorCorreo, setErrorCorreo] = useState('');
    const [errorMensaje, setErrorMensaje] = useState('');
    const [popup, setPopup] = useState(null);
    const [errorEnvio, setErrorEnvio] = useState('');
    const [enviando, setEnviando] = useState(false);
    const mostrarPopup = (titulo, mensaje, accionAlCerrar = null) => {
        setPopup({ titulo, mensaje, alCerrar: accionAlCerrar });
    };

    const cerrarPopup = () => {
        const accion = popup?.alCerrar;
        setPopup(null);
        if (accion) accion();
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    let esValido = true;

    setErrorNombre('');
    setErrorCorreo('');
    setErrorMensaje('');
    setErrorEnvio('');

    const nombreTrim = nombre.trim();
    const correoTrim = correo.trim();
    const mensajeTrim = mensaje.trim();

    if (nombreTrim === '') {
        setErrorNombre('El nombre es requerido.');
        esValido = false;
    } else if (nombreTrim.length > 100) {
        setErrorNombre('El nombre no puede superar los 100 caracteres.');
        esValido = false;
    }

    const dominiosPermitidos = [
        '@duoc.cl',
        '@profesor.duoc.cl',
        '@gmail.com'
    ];

    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (correoTrim === '') {
        setErrorCorreo('El correo es requerido.');
        esValido = false;
    } else if (correoTrim.length > 100) {
        setErrorCorreo('El correo no puede superar los 100 caracteres.');
        esValido = false;
    } else if (!correoRegex.test(correoTrim)) {
        setErrorCorreo('Ingresa un correo válido.');
        esValido = false;
    } else if (!dominiosPermitidos.some(
        dominio => correoTrim.toLowerCase().endsWith(dominio)
    )) {
        setErrorCorreo(
            'Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com.'
        );
        esValido = false;
    }

    if (mensajeTrim === '') {
        setErrorMensaje('El comentario es requerido.');
        esValido = false;
    } else if (mensajeTrim.length > 500) {
        setErrorMensaje('El comentario no puede superar los 500 caracteres.');
        esValido = false;
    }

    if (!esValido) return;

    try {
        setEnviando(true);

        const datosContacto = {
            nombre: nombreTrim,
            correo: correoTrim,
            mensaje: mensajeTrim
        };

        await ContactoService.enviarMensaje(datosContacto);

        mostrarPopup(
            '¡Mensaje Enviado!',
            '¡Mensaje enviado con éxito!'
        );

        setNombre('');
        setCorreo('');
        setMensaje('');

    } catch (error) {
        console.error('Error al enviar el mensaje:', error);

        setErrorEnvio(
            error.response?.data?.mensaje ||
            error.response?.data?.message ||
            'No se pudo enviar el mensaje. Inténtalo nuevamente.'
        );

    } finally {
        setEnviando(false);
    }
};

    return (
        <main>
            <div className="container pb-5">
                <div className="cabecera-pagina">
                    <span className="etiqueta">Contacto</span>
                    <h1>Hablemos</h1>
                    <p>Escríbenos y te responderemos a la brevedad.</p>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-12 col-lg-8 col-xl-7">
                        <div className="form-tarjeta">
                            <h2 className="fuente-palabras mb-4" style={{ fontSize: '1.4rem' }}>Envíanos un mensaje</h2>
                            <form id="formContacto" noValidate onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="nombreId" className="form-label">Nombre Completo</label>
                                    <input type="text" className="form-control" id="nombreId" maxLength="101" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                                    <div className="invalid-feedback d-block text-danger">{errorNombre}</div>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="correoContacto" className="form-label">Correo Electronico</label>
                                    <input type="text" className="form-control" id="correoContacto" maxLength="101" placeholder="tucorreo@gmail.com" value={correo} onChange={(e) => setCorreo(e.target.value)} />
                                    <div className="invalid-feedback d-block text-danger">{errorCorreo}</div>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="mensajeContacto" className="form-label">Contenido</label>
                                    <textarea className="form-control" id="mensajeContacto" rows="5" maxLength="500" placeholder="¿En qué podemos ayudarte?" value={mensaje} onChange={(e) => setMensaje(e.target.value)}></textarea>
                                    <div className="contador-car">{mensaje.length}/500</div>
                                    <div className="invalid-feedback d-block text-danger">{errorMensaje}</div>
                                </div>
                                {errorEnvio && (
                                    <div className="alert alert-danger text-center">
                                        {errorEnvio}
                                    </div>
                                )}
                                <button type="submit" className="btn boton-reini w-100 py-3" disabled={enviando}>
                                    <i className="bi bi-send-fill me-2"></i>{enviando ? 'Enviando...' : 'Enviar Mensaje'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {popup && (
                <div 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999
                    }}
                >
                    <div 
                        className="caja-gris p-4 text-center text-white" 
                        style={{ 
                            maxWidth: '420px', 
                            width: '90%', 
                            borderRadius: '10px', 
                            border: '2px solid #f97316',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
                        }}
                    >
                        <h4 className="fuente-palabras mb-3" style={{ color: '#f97316' }}>
                            {popup.titulo}
                        </h4>
                        <p className="fuente-palabras-slim mb-4" style={{ fontSize: '1.05rem' }}>
                            {popup.mensaje}
                        </p>
                        <button 
                            type="button" 
                            className="btn boton-reini px-4 py-2" 
                            onClick={cerrarPopup}
                        >
                            Aceptar
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Contacto;