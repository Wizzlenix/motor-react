import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Perfil from '../../views/admin/perfil';
import { ProveedorUsuario } from '../../contexto/ContextoUsuario';
import AdminService from '../../services/AdminService';

const { navigateMock } = vi.hoisted(() => ({ navigateMock: vi.fn() }));

vi.mock('react-router-dom', async (importOriginal) => ({
    ...(await importOriginal()),
    useNavigate: () => navigateMock
}));

vi.mock('../../services/AdminService', () => ({
    default: { obtenerMetricasDashboard: vi.fn(), listarCategorias: vi.fn() }
}));

const renderizar = () =>
    render(
        <ProveedorUsuario>
            <MemoryRouter>
                <Perfil />
            </MemoryRouter>
        </ProveedorUsuario>
    );

describe('vista admin de perfil', () => {
    beforeEach(() => {
        localStorage.clear();
        navigateMock.mockClear();
        AdminService.obtenerMetricasDashboard.mockResolvedValue({
            productosInventario: 50,
            usuariosRegistrados: 4,
            totalCompras: 1
        });
        AdminService.listarCategorias.mockResolvedValue([{ id: 1 }, { id: 2 }, { id: 3 }]);
    });

    it('muestra el resumen de administración con los datos del backend', async () => {
        renderizar();
        expect(await screen.findByText('50')).toBeInTheDocument();
        expect(screen.getByText('4')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('muestra los datos de la sesión activa', () => {
        localStorage.setItem('usuario_activo', JSON.stringify({ nombre: 'Administrador', correo: 'admin@gmail.com', tipo: 'Administrador' }));
        renderizar();
        expect(screen.getByRole('heading', { name: 'Administrador' })).toBeInTheDocument();
        expect(screen.getByDisplayValue('admin@gmail.com')).toBeInTheDocument();
    });

    it('muestra que no hay sesión activa cuando nadie inició sesión', () => {
        renderizar();
        expect(screen.getByText(/sin sesión activa/i)).toBeInTheDocument();
    });

    it('cierra la sesión y redirige al inicio', () => {
        localStorage.setItem('usuario_activo', JSON.stringify({ nombre: 'Administrador', correo: 'admin@gmail.com', tipo: 'Administrador' }));
        renderizar();
        fireEvent.click(screen.getByRole('button', { name: /cerrar sesión/i }));
        expect(localStorage.getItem('usuario_activo')).toBeNull();
        expect(navigateMock).toHaveBeenCalledWith('/');
    });
});