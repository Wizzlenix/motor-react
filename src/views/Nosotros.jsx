import React from 'react';
import Reveal from '../components/Reveal';

const historia = [
    'Somos una bóveda de nostalgia gamer, nacida en Chile en 2026 de la mano de un grupo de amigos apasionados por las consolas de antaño. Cansados de ver cómo la nostalgia se perdía en cajones y bodegas, decidimos crear un espacio donde esos títulos que marcaron nuestra infancia pudieran tener una segunda vida.',
    'Contamos con una única sucursal física, donde vendemos, compramos y recibimos consolas y videojuegos retro. Ya sea que quieras hacerte con una pieza para tu colección, o que tengas guardada una consola que ya no usas y quieras darle una nueva vida, aquí encontrarás un espacio pensado para eso.',
    'Cada equipo que pasa por nuestras manos es revisado y probado antes de llegar a las tuyas, para asegurarnos de que, cuando la enciendas, la experiencia sea tan buena como la recuerdas.',
    'Más que una tienda, somos un punto de encuentro para quienes crecieron con un control en la mano y quieren volver a sentir esa magia.',
];

const equipo = [
    { nombre: 'Maxcel Valencia', rol: 'Desarrollador', img: '/img/iconons1.jpeg' },
    { nombre: 'Maximiliano Urrutia', rol: 'Desarrollador', img: '/img/iconons2.jpg' },
];

const faqs = [
    { q: '¿Compran consolas y juegos usados?', a: 'Sí, compramos y recibimos consolas y videojuegos retro que ya no uses. Si tienes equipos guardados, contáctanos a traves de nuestro formulario web y te contamos cómo funciona el proceso.' },
    { q: '¿Tienen tienda física o solo venden online?', a: 'Contamos con una única sucursal física en Santiago, donde puedes ver, probar y retirar tus productos en persona.' },
    { q: '¿Las consolas vienen con garantía?', a: 'Cada consola pasa por una revisión y prueba antes de ser puesta a la venta, así que puedes comprar con confianza. Consulta las condiciones específicas de garantía al momento de tu compra.' },
    { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos Visa, Mastercard y Mercado Pago, tanto en compras presenciales como en línea.' },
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
                    <div className="cita-final">¡Gracias por ser parte de esta bóveda de recuerdos!</div>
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
