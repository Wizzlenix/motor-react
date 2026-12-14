import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import AdminService from '../../services/AdminService';
import CatalogoService from '../../services/CatalogoService';
import ContactoService from '../../services/ContactoService';
import { adminApi, catalogoApi, contactoApi } from '../../services/api';

const ADMIN = 'http://localhost:8084/api/v1/admin';
const CATALOGO = 'http://localhost:8082/api';
const CONTACTO = 'http://localhost:8085/api/v1';
const dato = { nombre: 'x' };

const casos = [
    ['obtenerMetricasDashboard', () => AdminService.obtenerMetricasDashboard(), 'get', `${ADMIN}/dashboard/metricas`],
    ['listarProductos', () => AdminService.listarProductos(), 'get', `${ADMIN}/productos`],
    ['obtenerProductoPorId', () => AdminService.obtenerProductoPorId(1), 'get', `${ADMIN}/productos/1`],
    ['crearProducto', () => AdminService.crearProducto(dato), 'post', `${ADMIN}/productos`, dato],
    ['actualizarProducto', () => AdminService.actualizarProducto(1, dato), 'put', `${ADMIN}/productos/1`, dato],
    ['eliminarProducto', () => AdminService.eliminarProducto(1), 'delete', `${ADMIN}/productos/1`],
    ['obtenerProductosCriticos', () => AdminService.obtenerProductosCriticos(), 'get', `${ADMIN}/productos/criticos`],
    ['listarCategorias', () => AdminService.listarCategorias(), 'get', `${ADMIN}/categorias`],
    ['buscarCategoriaPorNombre', () => AdminService.buscarCategoriaPorNombre('Aceites y más'), 'get', `${ADMIN}/categorias/nombre/Aceites%20y%20m%C3%A1s`],
    ['crearCategoria', () => AdminService.crearCategoria(dato), 'post', `${ADMIN}/categorias`, dato],
    ['actualizarCategoria', () => AdminService.actualizarCategoria(2, dato), 'put', `${ADMIN}/categorias/2`, dato],
    ['eliminarCategoria', () => AdminService.eliminarCategoria(2), 'delete', `${ADMIN}/categorias/2`],
    ['listarUsuarios', () => AdminService.listarUsuarios(), 'get', `${ADMIN}/usuarios`],
    ['obtenerUsuarioPorId', () => AdminService.obtenerUsuarioPorId(5), 'get', `${ADMIN}/usuarios/5`],
    ['crearUsuario', () => AdminService.crearUsuario(dato), 'post', `${ADMIN}/usuarios`, dato],
    ['actualizarUsuario', () => AdminService.actualizarUsuario(5, dato), 'put', `${ADMIN}/usuarios/5`, dato],
    ['eliminarUsuario', () => AdminService.eliminarUsuario(5), 'delete', `${ADMIN}/usuarios/5`],
    ['listarHistorialCompras', () => AdminService.listarHistorialCompras(5), 'get', `${ADMIN}/usuarios/5/historial-compras`],
    ['listarOrdenes', () => AdminService.listarOrdenes(), 'get', `${ADMIN}/ordenes`],
    ['obtenerOrdenPorNumero', () => AdminService.obtenerOrdenPorNumero('#100'), 'get', `${ADMIN}/ordenes/numero/%23100`],
    ['actualizarOrden', () => AdminService.actualizarOrden(3, dato), 'put', `${ADMIN}/ordenes/3`, dato],
    ['eliminarOrden', () => AdminService.eliminarOrden(3), 'delete', `${ADMIN}/ordenes/3`],
    ['crearBlog', () => AdminService.crearBlog(dato), 'post', `${ADMIN}/blogs`, dato],
    ['actualizarBlog', () => AdminService.actualizarBlog(7, dato), 'put', `${ADMIN}/blogs/7`, dato],
    ['eliminarBlog', () => AdminService.eliminarBlog(7), 'delete', `${ADMIN}/blogs/7`],
    ['obtenerBlogs', () => CatalogoService.obtenerBlogs(), 'get', `${CATALOGO}/blogs`],
    ['obtenerBlogPorId', () => CatalogoService.obtenerBlogPorId(7), 'get', `${CATALOGO}/blogs/7`],
    ['listarMensajes', () => ContactoService.listarMensajes(), 'get', `${CONTACTO}/contacto`]
];

const clientes = [adminApi, catalogoApi, contactoApi];
const originales = clientes.map((c) => c.defaults.adapter);
let peticiones;

describe('integración de los servicios del admin con el backend', () => {
    beforeEach(() => {
        peticiones = [];
        clientes.forEach((cliente) => {
            cliente.defaults.adapter = async (config) => {
                peticiones.push(config);
                return { data: { ok: true }, status: 200, statusText: 'OK', headers: {}, config };
            };
        });
        localStorage.setItem('token_jwt', 'token-de-prueba');
    });

    afterEach(() => {
        clientes.forEach((cliente, i) => { cliente.defaults.adapter = originales[i]; });
        localStorage.clear();
    });

    it.each(casos)('%s usa el método y la ruta correctos', async (_nombre, llamar, metodo, url, cuerpo) => {
        const respuesta = await llamar();
        const peticion = peticiones[0];
        expect(peticiones).toHaveLength(1);
        expect(peticion.method).toBe(metodo);
        expect(`${peticion.baseURL}${peticion.url}`).toBe(url);
        expect(peticion.headers.Authorization).toBe('Bearer token-de-prueba');
        if (cuerpo) expect(JSON.parse(peticion.data)).toEqual(cuerpo);
        expect(respuesta).toEqual({ ok: true });
    });
});
