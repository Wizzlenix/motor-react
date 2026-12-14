import { useRef, useState } from 'react';
import AdminService from '../services/AdminService';

const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const TAMANO_MAXIMO = 5 * 1024 * 1024;

const SelectorImagen = ({ valor, onChange }) => {
    const entrada = useRef(null);
    const [arrastrando, setArrastrando] = useState(false);
    const [subiendo, setSubiendo] = useState(false);
    const [error, setError] = useState('');

    const procesar = async (archivo) => {
        if (!archivo) return;
        if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
            setError('Formato no permitido. Usa JPG, PNG, WEBP o GIF.');
            return;
        }
        if (archivo.size > TAMANO_MAXIMO) {
            setError('La imagen supera los 5 MB.');
            return;
        }
        setError('');
        setSubiendo(true);
        try {
            const respuesta = await AdminService.subirImagen(archivo);
            onChange(respuesta.url);
        } catch (e) {
            setError(e.response?.data?.error || 'No se pudo subir la imagen.');
        } finally {
            setSubiendo(false);
        }
    };

    const soltar = (e) => {
        e.preventDefault();
        setArrastrando(false);
        procesar(e.dataTransfer.files[0]);
    };

    const abrirSelector = () => entrada.current.click();

    return (
        <div>
            <div
                className={`zona-imagen${arrastrando ? ' activa' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Zona para arrastrar una imagen"
                onClick={abrirSelector}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        abrirSelector();
                    }
                }}
                onDragOver={(e) => {
                    e.preventDefault();
                    setArrastrando(true);
                }}
                onDragLeave={() => setArrastrando(false)}
                onDrop={soltar}
            >
                {valor ? (
                    <img key={valor} src={valor} alt="Vista previa" className="zona-imagen-preview" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                ) : (
                    <i className="bi bi-cloud-arrow-up"></i>
                )}
                <span>{subiendo ? 'Subiendo imagen...' : 'Arrastra una imagen aquí o haz clic para elegirla'}</span>
            </div>
            <input
                ref={entrada}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                hidden
                onChange={(e) => {
                    procesar(e.target.files[0]);
                    e.target.value = '';
                }}
            />
            {error && <div className="text-danger small mt-1" role="alert">{error}</div>}
            <label htmlFor="rutaImagen" className="form-label text-uppercase admin-etiqueta-form mt-3">Ruta de la imagen</label>
            <input
                id="rutaImagen"
                type="text"
                name="img"
                className="form-control rounded-0 border-dark"
                placeholder="/img/productos/ejemplo.jpg"
                value={valor}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default SelectorImagen;
