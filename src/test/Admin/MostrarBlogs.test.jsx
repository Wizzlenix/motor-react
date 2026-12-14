import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MostrarBlogs from '../../views/admin/mostrarblogs';
import AdminService from '../../services/AdminService';
import CatalogoService from '../../services/CatalogoService';

vi.mock('../../services/AdminService', () => ({
    default: { eliminarBlog: vi.fn() }
}));

vi.mock('../../services/CatalogoService', () => ({
    default: { obtenerBlogs: vi.fn() }
}));

const blogs = [
    { id: 1, titulo: 'Cómo elegir el aceite correcto', autor: 'Equipo MotorHub', fechaPublicacion: '2026-11-09', imagenUrl: '' },
    { id: 2, titulo: 'Guía rápida de neumáticos', autor: 'Equipo MotorHub', fechaPublicacion: '2026-11-16', imagenUrl: '' }
];

const renderizar = () =>
    render(
        <MemoryRouter>
            <MostrarBlogs />
        </MemoryRouter>
    );

describe('vista admin de blogs', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('lista los blogs que entrega el backend', async () => {
        CatalogoService.obtenerBlogs.mockResolvedValue(blogs);
        renderizar();
        expect(await screen.findByText('Cómo elegir el aceite correcto')).toBeInTheDocument();
        expect(screen.getByText('Guía rápida de neumáticos')).toBeInTheDocument();
    });

    it('muestra un mensaje cuando no hay blogs', async () => {
        CatalogoService.obtenerBlogs.mockResolvedValue([]);
        renderizar();
        expect(await screen.findByText(/no hay blogs publicados/i)).toBeInTheDocument();
    });

    it('muestra un error cuando el backend falla', async () => {
        CatalogoService.obtenerBlogs.mockRejectedValue(new Error('fallo'));
        renderizar();
        expect(await screen.findByText(/no se pudieron cargar los blogs/i)).toBeInTheDocument();
    });

    it('borra un blog después de confirmar', async () => {
        CatalogoService.obtenerBlogs.mockResolvedValue(blogs);
        AdminService.eliminarBlog.mockResolvedValue({ exito: true });
        renderizar();
        await screen.findByText('Cómo elegir el aceite correcto');
        fireEvent.click(screen.getAllByRole('button', { name: 'Borrar' })[0]);
        const modal = screen.getByRole('dialog');
        fireEvent.click(within(modal).getByRole('button', { name: 'Borrar' }));
        await vi.waitFor(() => expect(AdminService.eliminarBlog).toHaveBeenCalledWith(1));
        await vi.waitFor(() => expect(screen.queryByText('Cómo elegir el aceite correcto')).not.toBeInTheDocument());
    });

    it('cada blog tiene un botón para editarlo', async () => {
        CatalogoService.obtenerBlogs.mockResolvedValue(blogs);
        renderizar();
        const enlaces = await screen.findAllByRole('link', { name: 'Editar' });
        expect(enlaces.map((e) => e.getAttribute('href'))).toEqual(['/admin/blogs/editar/1', '/admin/blogs/editar/2']);
    });
});
