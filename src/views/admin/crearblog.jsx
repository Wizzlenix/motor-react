import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AdminService from '../../services/AdminService';
import CatalogoService from '../../services/CatalogoService';
import { TIENDA } from '../../config/tienda';

const fechaHoy = () => {
    const ahora = new Date();
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    const dia = String(ahora.getDate()).padStart(2, '0');
    return `${ahora.getFullYear()}-${mes}-${dia}`;
};

const CrearBlog = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const editando = id !== undefined;
    const [cargando, setCargando] = useState(editando);
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState(`Equipo ${TIENDA.nombre}`);
    const [fechaPublicacion, setFechaPublicacion] = useState(fechaHoy());
    const [imagenUrl, setImagenUrl] = useState('');
    const [contenido, setContenido] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!editando) return;
        CatalogoService.obtenerBlogPorId(id)
            .then((blog) => {
                setTitulo(blog.titulo || '');
                setAutor(blog.autor || '');
                setFechaPublicacion(blog.fechaPublicacion || '');
                setImagenUrl(blog.imagenUrl || '');
                setContenido(blog.contenido || '');
                setCargando(false);
            })
            .catch(() => setError('No se pudo cargar el blog.'));
    }, [id, editando]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const datos = {
                titulo: titulo.trim(),
                contenido: contenido.trim(),
                autor: autor.trim() || null,
                fechaPublicacion: fechaPublicacion || null,
                imagenUrl: imagenUrl.trim() || null
            };
            if (editando) {
                await AdminService.actualizarBlog(id, datos);
            } else {
                await AdminService.crearBlog(datos);
            }
            navigate('/admin/blogs');
        } catch (err) {
            setError(err.response?.data?.error || (editando ? 'No se pudo guardar el blog.' : 'No se pudo crear el blog.'));
        }
    };

    if (cargando) {
        return (
            <main className="col-12 col-md-9 col-xl-10 p-4">
                {error ? (
                    <div className="alert alert-danger" role="alert">
                        {error} <Link to="/admin/blogs" className="alert-link">Volver a Blogs</Link>
                    </div>
                ) : 'Cargando blog...'}
            </main>
        );
    }

    return (
        <main className="col-12 col-md-9 col-xl-10 p-4 p-md-5 admin-fondo-crear">
            <div className="p-4 p-md-5 mx-auto admin-caja-formulario">
                <div className="mb-4 p-2 text-center text-uppercase caja-gris fuente-palabras admin-titulo-formulario">
                    {editando ? 'Editar blog' : 'Crear nuevo blog'}
                </div>

                {error && <div className="alert alert-danger" role="alert">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="blogTitulo" className="form-label text-uppercase admin-etiqueta-form">Título</label>
                        <input
                            id="blogTitulo"
                            type="text"
                            className="form-control rounded-0 border-dark"
                            maxLength="150"
                            required
                            value={titulo}
                            onChange={(e) => { setTitulo(e.target.value); setError(''); }}
                        />
                    </div>

                    <div className="row">
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="blogAutor" className="form-label text-uppercase admin-etiqueta-form">Autor</label>
                            <input
                                id="blogAutor"
                                type="text"
                                className="form-control rounded-0 border-dark"
                                maxLength="80"
                                value={autor}
                                onChange={(e) => setAutor(e.target.value)}
                            />
                        </div>
                        <div className="col-12 col-md-6 mb-3">
                            <label htmlFor="blogFecha" className="form-label text-uppercase admin-etiqueta-form">Fecha de publicación</label>
                            <input
                                id="blogFecha"
                                type="date"
                                className="form-control rounded-0 border-dark"
                                value={fechaPublicacion}
                                onChange={(e) => setFechaPublicacion(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="blogImagen" className="form-label text-uppercase admin-etiqueta-form">Ruta de la imagen</label>
                        <input
                            id="blogImagen"
                            type="text"
                            className="form-control rounded-0 border-dark"
                            maxLength="255"
                            placeholder="/img/blog/blog-1.jpg"
                            value={imagenUrl}
                            onChange={(e) => setImagenUrl(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="blogContenido" className="form-label text-uppercase admin-etiqueta-form">Contenido</label>
                        <textarea
                            id="blogContenido"
                            className="form-control rounded-0 border-dark"
                            rows="8"
                            maxLength="2000"
                            required
                            value={contenido}
                            onChange={(e) => { setContenido(e.target.value); setError(''); }}
                        ></textarea>
                        <div className="text-end small text-muted">{contenido.length}/2000</div>
                    </div>

                    <div className="text-center mt-5 pt-3 d-flex justify-content-center gap-3 flex-wrap">
                        <button type="submit" className="btn text-uppercase px-5 py-2 admin-btn-registrar">{editando ? 'Guardar cambios' : 'Registrar'}</button>
                        <Link to="/admin/blogs" className="btn text-uppercase px-5 py-2 admin-btn-registrar">Cancelar</Link>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default CrearBlog;
