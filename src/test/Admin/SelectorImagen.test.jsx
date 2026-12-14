import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SelectorImagen from '../../components/SelectorImagen';

describe('campo de imagen del producto', () => {
    it('permite escribir la ruta de la imagen', () => {
        const onChange = vi.fn();
        render(<SelectorImagen valor="" onChange={onChange} />);
        fireEvent.change(screen.getByLabelText(/ruta de la imagen/i), { target: { value: '/img/productos/MOT-001.jpg' } });
        expect(onChange).toHaveBeenCalledWith('/img/productos/MOT-001.jpg');
    });

    it('muestra la vista previa cuando hay una ruta', () => {
        render(<SelectorImagen valor="/img/a.jpg" onChange={() => {}} />);
        expect(screen.getByAltText('Vista previa').getAttribute('src')).toBe('/img/a.jpg');
    });
});
