import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import CrearBlog from '../../views/admin/crearblog';
import AdminService from '../../services/AdminService';
import CatalogoService from '../../services/CatalogoService';

const { navigateMock } = vi.hoisted(() => ({ navigateMock: vi.fn() }));

vi.mock('react-router-dom', async (importOriginal) => ({
    ...(await importOriginal()),
    useNavigate: () => navigateMock
}));

vi.mock('../../services/AdminService', () => ({
    default: { crearBlog: vi.fn(), actualizarBlog: vi.fn() }
}));

vi.mock('../../services/CatalogoService', () => ({
    default: { obtenerBlogPorId: vi.fn() }
}));

const blog = {
    id: 7, titulo: 'Frenos', contenido: 'Revisa las pastillas', autor: 'Ana',
    fechaPublicacion: '2026-11-09', imagenUrl: '/img/blog/blog-1.jpg'
};

const renderizar = () =>
    render(
        <MemoryRouter initialEntries={['/admin/blogs/editar/7']}>
            <Routes>
                <Route path="/admin/blogs/editar/:id" element={<CrearBlog />} />
            </Routes>
        </MemoryRouter>
    );

describe('vista admin de editar blog', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        CatalogoService.obtenerBlogPorId.mockResolvedValue(blog);
    });

    it('carga el blog del backend y guarda con actualizarBlog', async () => {
        AdminService.actualizarBlog.mockResolvedValue(blog);
        renderizar();
        fireEvent.change(await screen.findByDisplayValue('Frenos'), { target: { value: 'Frenos y discos' } });
        fireEvent.click(screen.getByRole('button', { name: /guardar cambios/i }));

        await vi.waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/admin/blogs'));
        expect(CatalogoService.obtenerBlogPorId).toHaveBeenCalledWith('7');
        expect(AdminService.actualizarBlog).toHaveBeenCalledWith('7', {
            titulo: 'Frenos y discos', contenido: 'Revisa las pastillas', autor: 'Ana',
            fechaPublicacion: '2026-11-09', imagenUrl: '/img/blog/blog-1.jpg'
        });
        expect(AdminService.crearBlog).not.toHaveBeenCalled();
    });

    it('muestra el error del backend al guardar', async () => {
        AdminService.actualizarBlog.mockRejectedValue({ response: { data: { error: 'El título del blog es obligatorio' } } });
        renderizar();
        await screen.findByDisplayValue('Frenos');
        fireEvent.click(screen.getByRole('button', { name: /guardar cambios/i }));
        expect(await screen.findByText('El título del blog es obligatorio')).toBeInTheDocument();
        expect(navigateMock).not.toHaveBeenCalled();
    });

    it('avisa si el blog no se puede cargar', async () => {
        CatalogoService.obtenerBlogPorId.mockRejectedValue(new Error('404'));
        renderizar();
        expect(await screen.findByText(/no se pudo cargar el blog/i)).toBeInTheDocument();
    });
});
