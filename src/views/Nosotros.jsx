import React from 'react';
import Reveal from '../components/Reveal';

const historia = [
    'Somos MotorHub, una tienda automotriz nacida en Chile en 2026 con el objetivo de reunir en un solo lugar repuestos, lubricantes, neumáticos y accesorios confiables para el cuidado diario de tu vehículo.',
    'Trabajamos con un catálogo pensado para cubrir desde la mantención preventiva —como filtros, bujías, aceites y pastillas de freno— hasta el equipamiento eléctrico, iluminación y confort interior.',
    'Cada producto que ofrecemos es seleccionado por su calidad, compatibilidad y durabilidad, para que puedas realizar tus compras con tranquilidad y recibir exactamente lo que tu auto necesita.',
    'Más que una tienda de repuestos, buscamos acompañarte en cada kilómetro con información clara, buenos precios y atención cercana.',
];

const equipo = [
    { nombre: 'Maxcel Valencia', rol: 'Desarrollador', img: '/img/iconons1.jpeg' },
    { nombre: 'Maximiliano Urrutia', rol: 'Desarrollador', img: '/img/iconons2.jpg' },
];

const faqs = [
    { q: '¿Cómo sé qué repuesto o aceite es compatible con mi auto?', a: 'Puedes revisar el manual de tu vehículo o escribirnos desde nuestro formulario de contacto indicando marca, modelo y año para orientarte.' },
    { q: '¿Tienen tienda física o solo venden online?', a: 'Contamos con sucursal física en Santiago y despacho a todo Chile para todos los repuestos, neumáticos y accesorios del catálogo.' },
    { q: '¿Los repuestos y baterías cuentan con garantía?', a: 'Sí, todos nuestros productos nuevos cuentan con garantía por fallas de fabricación. Consulta las condiciones específicas al momento de tu compra.' },
    { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos Visa, Mastercard, RedCompra / Débito y Mercado Pago en compras en línea.' },
];

const Nosotros = () => {
    return (
        <main>
            <div className="container">
                <div className="cabecera-pagina">
                    <span className="etiqueta">Quiénes somos</span>
                    <h1>Sobre Nosotros</h1>
                </div>

                <div className="row g-4">
                    {historia.map((texto, i) => (
                        <div className="col-12 col-md-6" key={i}>
                            <Reveal delay={i * 80} className="h-100">
                                <div className="historia-card">
                                    <div className="num">0{i + 1}</div>
                                    <p>{texto}</p>
                                </div>
                            </Reveal>
                        </div>
                    ))}
                </div>

                <Reveal className="mt-4">
                    <div className="cita-final">¡Gracias por confiar en MotorHub para cuidar tu auto!</div>
                </Reveal>

                <section className="seccion pb-2">
                    <Reveal>
                        <h2 className="seccion-titulo text-center mb-4">Equipo</h2>
                    </Reveal>
                    <div className="row g-4 justify-content-center">
                        {equipo.map((m, i) => (
                            <div className="col-12 col-sm-6 col-lg-4" key={m.nombre}>
                                <Reveal delay={i * 100}>
                                    <div className="miembro">
                                        <img src={m.img} alt="Integrante del equipo" />
                                        <p className="fuente-palabras mb-0">{m.nombre}</p>
                                        <span className="rol">{m.rol}</span>
                                    </div>
                                </Reveal>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="seccion">
                    <Reveal>
                        <h2 className="seccion-titulo text-center mb-4">Preguntas Frecuentes (FAQ)</h2>
                    </Reveal>
                    <div className="accordion faq-wrap mx-auto" id="faqAccordion" style={{ maxWidth: 820 }}>
                        {faqs.map((f, i) => (
                            <div className="accordion-item item-faq" key={i}>
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i + 1}`}>
                                        <span className="letra-pregunta">Q.</span> {f.q}
                                    </button>
                                </h2>
                                <div id={`faq${i + 1}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <span className="letra-respuesta">A.</span> {f.a}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Nosotros;
