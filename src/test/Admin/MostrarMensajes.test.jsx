import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import MostrarMensajes from '../../views/admin/mostrarmensajes';
import ContactoService from '../../services/ContactoService';

vi.mock('../../services/ContactoService', () => ({
    default: { listarMensajes: vi.fn() }
}));

describe('vista admin de mensajes', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('lista los mensajes que entrega el backend', async () => {
        ContactoService.listarMensajes.mockResolvedValue([
            { id: 1, nombre: 'Luis', correo: 'luis@gmail.com', mensaje: 'Necesito una batería', fechaEnvio: '2026-12-01T10:00:00' }
        ]);
        render(<MostrarMensajes />);
        expect(await screen.findByText('Necesito una batería')).toBeInTheDocument();
        expect(screen.getByText('luis@gmail.com')).toBeInTheDocument();
    });

    it('avisa cuando no hay mensajes', async () => {
        ContactoService.listarMensajes.mockResolvedValue([]);
        render(<MostrarMensajes />);
        expect(await screen.findByText(/no hay mensajes recibidos/i)).toBeInTheDocument();
    });

    it('avisa cuando el backend falla', async () => {
        ContactoService.listarMensajes.mockRejectedValue(new Error('fallo'));
        render(<MostrarMensajes />);
        expect(await screen.findByText(/no se pudieron cargar los mensajes/i)).toBeInTheDocument();
    });
});
