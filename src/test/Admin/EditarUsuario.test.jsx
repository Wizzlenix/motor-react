import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import EditarUsuario from '../../views/admin/editarusuario';
import AdminService from '../../services/AdminService';
import { datosUbicacion } from '../../data/territorio';

const { navigateMock } = vi.hoisted(() => ({ navigateMock: vi.fn() }));

vi.mock('react-router-dom', async (importOriginal) => ({
    ...(await importOriginal()),
    useNavigate: () => navigateMock
}));

vi.mock('../../services/AdminService', () => ({
    default: { obtenerUsuarioPorId: vi.fn(), actualizarUsuario: vi.fn() }
}));

const usuario = {
    id: 5, run: '12345678', nombre: 'Ana', apellidos: 'Pérez', correo: 'ana@gmail.com',
    telefono: '999999999', fechaNacimiento: '2000-01-01', direccionDefecto: 'Calle 1',
    region: datosUbicacion[0].region, comuna: datosUbicacion[0].comunas[0], rol: 'CLIENTE'
};

const renderizar = () =>
    render(
        <MemoryRouter initialEntries={['/admin/editarusuario/5']}>
            <Routes>
                <Route path="/admin/editarusuario/:indice" element={<EditarUsuario />} />
            </Routes>
        </MemoryRouter>
    );

describe('vista admin de editar usuario', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        AdminService.obtenerUsuarioPorId.mockResolvedValue(usuario);
    });

    it('carga el usuario desde el backend', async () => {
        renderizar();
        expect(await screen.findByDisplayValue('Ana')).toBeInTheDocument();
        expect(screen.getByDisplayValue('ana@gmail.com')).toBeInTheDocument();
        expect(AdminService.obtenerUsuarioPorId).toHaveBeenCalledWith('5');
    });

    it('guarda en el backend sin cambiar la contraseña si queda en blanco', async () => {
        AdminService.actualizarUsuario.mockResolvedValue(usuario);
        renderizar();
        fireEvent.change(await screen.findByDisplayValue('Ana'), { target: { value: 'Carla' } });
        fireEvent.click(screen.getByRole('button', { name: /guardar cambios/i }));

        expect(await screen.findByText('Usuario actualizado con éxito.')).toBeInTheDocument();
        expect(AdminService.actualizarUsuario).toHaveBeenCalledWith('5', expect.objectContaining({ nombre: 'Carla', direccionDefecto: 'Calle 1' }));
        expect(AdminService.actualizarUsuario.mock.calls[0][1].password).toBeUndefined();
    });

    it('avisa cuando el usuario no existe', async () => {
        AdminService.obtenerUsuarioPorId.mockRejectedValue(new Error('404'));
        renderizar();
        expect(await screen.findByText(/usuario no encontrado/i)).toBeInTheDocument();
    });
});
