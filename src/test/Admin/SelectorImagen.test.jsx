import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SelectorImagen from '../../components/SelectorImagen';
import AdminService from '../../services/AdminService';

vi.mock('../../services/AdminService', () => ({
    default: { subirImagen: vi.fn() }
}));

const crearArchivo = (nombre, tipo, tamano) => {
    const archivo = new File(['contenido'], nombre, { type: tipo });
    if (tamano) Object.defineProperty(archivo, 'size', { value: tamano });
    return archivo;
};

describe('selector de imagen del producto', () => {
    let onChange;

    beforeEach(() => {
        vi.clearAllMocks();
        onChange = vi.fn();
    });

    it('sube la imagen arrastrada y entrega la url al formulario', async () => {
        AdminService.subirImagen.mockResolvedValue({ url: 'http://localhost:8084/uploads/productos/foto.png' });
        render(<SelectorImagen valor="" onChange={onChange} />);
        const archivo = crearArchivo('foto.png', 'image/png');
        fireEvent.drop(screen.getByRole('button', { name: /zona para arrastrar/i }), { dataTransfer: { files: [archivo] } });
        await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith('http://localhost:8084/uploads/productos/foto.png'));
        expect(AdminService.subirImagen).toHaveBeenCalledWith(archivo);
    });

    it('sube la imagen elegida desde el explorador de archivos', async () => {
        AdminService.subirImagen.mockResolvedValue({ url: '/uploads/productos/otra.jpg' });
        const { container } = render(<SelectorImagen valor="" onChange={onChange} />);
        const archivo = crearArchivo('otra.jpg', 'image/jpeg');
        fireEvent.change(container.querySelector('input[type="file"]'), { target: { files: [archivo] } });
        await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith('/uploads/productos/otra.jpg'));
    });

    it('rechaza archivos que no son imágenes', async () => {
        render(<SelectorImagen valor="" onChange={onChange} />);
        fireEvent.drop(screen.getByRole('button', { name: /zona para arrastrar/i }), {
            dataTransfer: { files: [crearArchivo('notas.txt', 'text/plain')] }
        });
        expect(await screen.findByText(/formato no permitido/i)).toBeInTheDocument();
        expect(AdminService.subirImagen).not.toHaveBeenCalled();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('rechaza imágenes de más de 5 MB', async () => {
        render(<SelectorImagen valor="" onChange={onChange} />);
        fireEvent.drop(screen.getByRole('button', { name: /zona para arrastrar/i }), {
            dataTransfer: { files: [crearArchivo('grande.png', 'image/png', 6 * 1024 * 1024)] }
        });
        expect(await screen.findByText(/supera los 5 mb/i)).toBeInTheDocument();
        expect(AdminService.subirImagen).not.toHaveBeenCalled();
    });

    it('muestra el error del backend si falla la subida', async () => {
        AdminService.subirImagen.mockRejectedValue({ response: { data: { error: 'Formato no permitido' } } });
        render(<SelectorImagen valor="" onChange={onChange} />);
        fireEvent.drop(screen.getByRole('button', { name: /zona para arrastrar/i }), {
            dataTransfer: { files: [crearArchivo('foto.png', 'image/png')] }
        });
        expect(await screen.findByText('Formato no permitido')).toBeInTheDocument();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('permite escribir la ruta de la imagen a mano', () => {
        render(<SelectorImagen valor="" onChange={onChange} />);
        fireEvent.change(screen.getByLabelText(/ruta de la imagen/i), { target: { value: '/img/productos/MOT-001.jpg' } });
        expect(onChange).toHaveBeenCalledWith('/img/productos/MOT-001.jpg');
    });
});
