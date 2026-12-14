import Logo from '../components/Logo';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import { datosUbicacion } from '../data/territorio';

export { datosUbicacion };

const Registro = () => {
    const [formulario, setFormulario] = useState({
        run: '',
        nombre: '',
        apellidos: '',
        correo: '',
        password: '',
        confirmarPassword: '',
        telefono: '',
        fechaNacimiento: '',
        direccion: ''
    });

    const [indiceRegion, setIndiceRegion] = useState('');
    const [comunaSeleccionada, setComunaSeleccionada] = useState('');
    const [cargando, setCargando] = useState(false);
    const [popup, setPopup] = useState(null);

    const navigate = useNavigate();

    const mostrarPopup = (titulo, mensaje, accionAlCerrar = null) => {
        setPopup({ titulo, mensaje, alCerrar: accionAlCerrar });
    };

    const cerrarPopup = () => {
        const accion = popup?.alCerrar;
        setPopup(null);
        if (accion) accion();
    };

    const handleChange = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formulario.password !== formulario.confirmarPassword) {
            mostrarPopup("Error", "Las contraseñas no coinciden.");
            return;
        }

        const correoNormalizado = formulario.correo.trim().toLowerCase();
        if (!correoNormalizado.endsWith("@duoc.cl") && !correoNormalizado.endsWith("@profesor.duoc.cl") && !correoNormalizado.endsWith("@gmail.com")) {
            mostrarPopup("Aviso", "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.");
            return;
        }

        const regionNombre = indiceRegion !== '' ? datosUbicacion[indiceRegion].region : '';

        const nuevoUsuario = {
            run: formulario.run.trim(),
            nombre: formulario.nombre.trim(),
            apellidos: formulario.apellidos.trim(),
            correo: correoNormalizado,
            password: formulario.password.trim(),
            rol: "Cliente",
            telefono: formulario.telefono.trim(),
            fechaNacimiento: formulario.fechaNacimiento || null,
            direccionDefecto: formulario.direccion.trim(),
            region: regionNombre,
            comuna: comunaSeleccionada
        };

        setCargando(true);
        try {
            await AuthService.registro(nuevoUsuario);
            mostrarPopup("¡Registro Exitoso!", "Tu cuenta ha sido creada exitosamente en el sistema. Ahora puedes iniciar sesión.", () => {
                navigate('/inicio');
            });
        } catch (error) {
            console.error("Error en registro:", error);
            const msg = error.response?.data?.error || "No se pudo registrar el usuario. El correo o RUN ya existen, o el servicio no está disponible.";
            mostrarPopup("Error al Registrar", msg);
        } finally {
            setCargando(false);
        }
    };

    return (
        <main>
            <div className="container mt-5">
                <div className="text-center">
                    <Logo size={64} />
                </div>
            </div>

            <div className="container mb-5 pt-5">
                <div className="row">
                    <div className="col-12 col-md-8 mx-auto p-4 caja-gris">
                        <div>
                            <div className="cabeza-formulario-gris caja-gris" style={{ backgroundColor: '#1f3158' }}>
                                <h5 className="mb-0 text-center">Registro de Cliente</h5>
                            </div>
                            <form id="f-registro" onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">RUN*</label>
                                        <input type="text" name="run" className="form-control border-dark" placeholder="12345678-9" required value={formulario.run} onChange={handleChange} />
                                    </div>
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">CORREO ELECTRÓNICO*</label>
                                        <input type="email" name="correo" className="form-control border-dark" placeholder="usuario@duoc.cl" required value={formulario.correo} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">NOMBRE*</label>
                                        <input type="text" name="nombre" className="form-control border-dark" required value={formulario.nombre} onChange={handleChange} />
                                    </div>
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">APELLIDOS*</label>
                                        <input type="text" name="apellidos" className="form-control border-dark" required value={formulario.apellidos} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">CONTRASEÑA*</label>
                                        <input type="password" name="password" className="form-control border-dark" required value={formulario.password} onChange={handleChange} />
                                    </div>
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">CONFIRMAR CONTRASEÑA*</label>
                                        <input type="password" name="confirmarPassword" className="form-control border-dark" required value={formulario.confirmarPassword} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">TELÉFONO (Opcional)</label>
                                        <input type="tel" name="telefono" className="form-control border-dark" value={formulario.telefono} onChange={handleChange} />
                                    </div>
                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label mb-1 fuente-palabras-slim">FECHA DE NACIMIENTO (Opcional)</label>
                                        <input type="date" name="fechaNacimiento" className="form-control border-dark" value={formulario.fechaNacimiento} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label mb-1 fuente-palabras-slim">DIRECCIÓN DE ENTREGA*</label>
                                    <input type="text" name="direccion" className="form-control border-dark" maxLength="300" required value={formulario.direccion} onChange={handleChange} />
                                </div>
                                
                                <div className="row mt-4 mb-4">
                                    <div className="col-12 col-md-6 mb-3">
                                        <select className="form-select border-dark border-2" required value={indiceRegion} onChange={(e) => { setIndiceRegion(e.target.value); setComunaSeleccionada(''); }}>
                                            <option value="" disabled>Seleccione la región</option>
                                            {datosUbicacion.map((item, index) => (
                                                <option key={index} value={index}>{item.region}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-12 col-md-6 mb-3">
                                        <select className="form-select border-dark border-2" required value={comunaSeleccionada} onChange={(e) => setComunaSeleccionada(e.target.value)}>
                                            <option value="" disabled>Seleccione la comuna</option>
                                            {indiceRegion !== '' && datosUbicacion[indiceRegion].comunas.map((comuna, idx) => (
                                                <option key={idx} value={comuna}>{comuna}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="text-center mt-3 boton-reini">
                                    <button type="submit" className="btn boton-reini px-5 py-2" disabled={cargando}>
                                        {cargando ? 'REGISTRANDO...' : 'REGISTRAR'}
                                    </button>
                                </div>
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

export default Registro;
