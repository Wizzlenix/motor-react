import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Reportes from '../../views/admin/reportes';

describe('vista admin de reportes', () => {
    it('muestra los totales y la proyección de los datos de ejemplo', () => {
        render(<Reportes />);
        expect(screen.getByText('CLP$6.410.000')).toBeInTheDocument();
        expect(screen.getByText('CLP$2.550.000')).toBeInTheDocument();
        expect(screen.getByText('CLP$4.700.000')).toBeInTheDocument();
        expect(screen.getByText(/datos de ejemplo/i)).toBeInTheDocument();
    });
});
