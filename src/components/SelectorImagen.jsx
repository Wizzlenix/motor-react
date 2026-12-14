const SelectorImagen = ({ valor, onChange }) => (
    <div>
        {valor && (
            <img key={valor} src={valor} alt="Vista previa" className="imagen-vista-previa" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        )}
        <label htmlFor="rutaImagen" className="form-label text-uppercase admin-etiqueta-form">Ruta de la imagen</label>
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

export default SelectorImagen;
