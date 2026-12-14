import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CrearBlog from '../../views/admin/crearblog';
import AdminService from '../../services/AdminService';

const { navigateMock } = vi.hoisted(() => ({ navigateMock: vi.fn() }));

vi.mock('react-router-dom', async (importOriginal) => ({
    ...(await importOriginal()),
    useNavigate: () => navigateMock
}));

vi.mock('../../services/AdminService', () => ({
    default: { crearBlog: vi.fn() }
}));

const renderizar = () =>
    render(
        <MemoryRouter>
            <CrearBlog />
        </MemoryRouter>
    );

describe('vista admin de crear blog', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('actualiza el contador de caracteres del contenido', () => {
        renderizar();
        fireEvent.change(screen.getByLabelText(/contenido/i), { target: { value: 'Hola' } });
        expect(screen.getByText('4/2000')).toBeInTheDocument();
    });

    it('muestra el error del backend al fallar la creación', async () => {
        AdminService.crearBlog.mockRejectedValue({ response: { data: { error: 'Datos del blog inválidos' } } });
        renderizar();
        fireEvent.change(screen.getByLabelText(/título/i), { target: { value: 'Nuevo blog' } });
        fireEvent.change(screen.getByLabelText(/contenido/i), { target: { value: 'Texto del blog' } });
        fireEvent.click(screen.getByRole('button', { name: /registrar/i }));
        expect(await screen.findByText(/datos del blog inválidos/i)).toBeInTheDocument();
        expect(navigateMock).not.toHaveBeenCalled();
    });

    it('guarda el blog y vuelve al listado', async () => {
        AdminService.crearBlog.mockResolvedValue({ id: 5 });
        renderizar();
        fireEvent.change(screen.getByLabelText(/título/i), { target: { value: 'Nuevo blog' } });
        fireEvent.change(screen.getByLabelText(/autor/i), { target: { value: 'Max' } });
        fireEvent.change(screen.getByLabelText(/contenido/i), { target: { value: 'Texto del blog' } });
        fireEvent.click(screen.getByRole('button', { name: /registrar/i }));
        await vi.waitFor(() => expect(navigateMock).toHaveBeenCalledWith('/admin/blogs'));
        expect(AdminService.crearBlog).toHaveBeenCalledWith(expect.objectContaining({
            titulo: 'Nuevo blog',
            autor: 'Max',
            contenido: 'Texto del blog',
            imagenUrl: null
        }));
    });
});
