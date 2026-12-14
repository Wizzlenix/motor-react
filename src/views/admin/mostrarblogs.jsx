import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminService from '../../services/AdminService';
import CatalogoService from '../../services/CatalogoService';

const MostrarBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [porBorrar, setPorBorrar] = useState(null);

    useEffect(() => {
        const cargarBlogs = async () => {
            try {
                const lista = await CatalogoService.obtenerBlogs();
                setBlogs(lista || []);
            } catch (e) {
                console.error('Error al cargar los blogs:', e);
                setError('No se pudieron cargar los blogs.');
            } finally {
                setCargando(false);
            }
        };

        cargarBlogs();
    }, []);

    const confirmarBorrado = async () => {
        const blog = porBorrar;
        setPorBorrar(null);
        try {
            await AdminService.eliminarBlog(blog.id);
            setBlogs((lista) => lista.filter((b) => b.id !== blog.id));
            setError('');
        } catch (e) {
            setError(e.response?.data?.error || 'No se pudo borrar el blog.');
        }
    };

    if (cargando) {
        return <div className="col p-4">Cargando blogs...</div>;
    }

    return (
        <main className="col-12 col-md-9 col-xl-10 p-4 admin-contenido-principal">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <h2 className="fuente-palabras mb-3 mb-md-0 admin-titulo-pagina">Gestión de Blogs</h2>
                <Link to="/admin/blogs/nuevo" className="btn admin-btn-nuevo">+ Nuevo Blog</Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {blogs.length === 0 && !error && (
                <p className="text-center text-muted">No hay blogs publicados.</p>
            )}

            {blogs.length > 0 && (
                <div className="p-4 mb-4 admin-caja-tabla">
                    <div className="admin-ancho-tabla">
                        <div className="row mb-2 pb-2 fuente-palabras admin-encabezado-tabla">
                            <div className="col-1">ID</div>
                            <div className="col-2">Imagen</div>
                            <div className="col-3">Título</div>
                            <div className="col-2">Autor</div>
                            <div className="col-2">Fecha</div>
                            <div className="col-2 text-center">Acciones</div>
                        </div>

                        {blogs.map((blog) => (
                            <div key={blog.id} className="row align-items-center mb-2 pb-2" style={{ borderBottom: '1px solid #cccccc', color: '#333333' }}>
                                <div className="col-1">{blog.id}</div>
                                <div className="col-2">
                                    <img
                                        src={blog.imagenUrl || '/img/tiendaplaceholde.png'}
                                        alt={blog.titulo}
                                        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }}
                                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/img/tiendaplaceholde.png'; }}
                                    />
                                </div>
                                <div className="col-3">{blog.titulo}</div>
                                <div className="col-2">{blog.autor}</div>
                                <div className="col-2">{blog.fechaPublicacion}</div>
                                <div className="col-2 d-flex justify-content-center gap-2 flex-wrap">
                                    <Link to={`/admin/blogs/editar/${blog.id}`} className="btn admin-btn-nuevo btn-sm">Editar</Link>
                                    <button type="button" className="btn btn-danger btn-sm" onClick={() => setPorBorrar(blog)}>Borrar</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {porBorrar !== null && (
                <>
                    <div className="modal d-block" tabIndex="-1" role="dialog">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Borrar blog</h5>
                                </div>
                                <div className="modal-body">
                                    ¿Seguro que deseas borrar el blog "{porBorrar.titulo}"? Esta acción no se puede deshacer.
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setPorBorrar(null)}>Cancelar</button>
                                    <button type="button" className="btn btn-danger" onClick={confirmarBorrado}>Borrar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop show"></div>
                </>
            )}
        </main>
    );
};

export default MostrarBlogs;
