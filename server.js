const http = require('http');
const version = require('./package.json').version;

const productos = [
    { nombre: 'Vellocino de oro', precio: 550 },
    { nombre: 'Espada de Perseo', precio: 75 },
    { nombre: 'Hilo de Ariadna', precio: 45 },
    { nombre: 'Arco de Odiseo', precio: 499 },
    { nombre: 'Alas de Icaro', precio: 65 }
];

const mitos = {
    'Vellocino de oro': 'Jas&oacute;n y los argonautas viajaron a la C&oacute;lquide para conseguir el vellocino de oro, con ayuda de Medea.',
    'Espada de Perseo': 'Perseo evit&oacute; mirar directamente a Medusa y us&oacute; su reflejo para vencerla.',
    'Hilo de Ariadna': 'Ariadna ayud&oacute; a Teseo a salir del laberinto del Minotauro gracias a un hilo.',
    'Arco de Odiseo': 'Al regresar a &Iacute;taca, Odiseo demostr&oacute; su identidad al tensar su arco y superar la prueba de los pretendientes.',
    'Alas de Icaro': 'D&eacute;dalo fabric&oacute; alas de cera y plumas. &Iacute;caro vol&oacute; demasiado cerca del sol, la cera se derriti&oacute; y cay&oacute; al mar.'
};

http.createServer((req, res) => {

    if (req.url === '/health') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify({
            status: 'OK',
            version: version
        }));
    }

    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>MITOLOGIA GRIEGA TESA</title>

            <style>
                body {
                    font-family: Georgia, 'Times New Roman', serif;
                    margin: 0;
                    background: #f5eddf;
                    color: #2e2925;
                }

                header {
                    background: #93422e;
                    color: white;
                    padding: 40px;
                    text-align: center;
                }

                main {
                    max-width: 1100px;
                    margin: auto;
                    padding: 30px;
                }

                .productos {
                    display: grid;
                    grid-template-columns:
                        repeat(auto-fit, minmax(220px, 1fr));
                    gap: 20px;
                }

                article {
                    background: #fffaf0;
                    border-top: 4px solid #c39b57;
                    padding: 25px;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px #00000015;
                }

                .mito {
                    line-height: 1.6;
                    font-size: 16px;
                }

                article p {
                    color: #8a4d18;
                    font-size: 22px;
                    font-weight: bold;
                }

                footer {
                    background: #2e2925;
                    color: white;
                    padding: 20px;
                    text-align: center;
                }
            </style>
        </head>

        <body>
            <header>
                <h1>MITOLOGIA GRIEGA TESA</h1>
                <p>Juan Santacruz</p>
                <p>Desarrollo de Software</p>
                <h2>Version ${version}</h2>
            </header>

            <main>
                <h2>Historias y reliquias de la antigua Grecia</h2>
                <p>Cat&aacute;logo ficticio de objetos legendarios y sus mitos.</p>

                <section class="productos">
                    ${productos.map(p => `
                        <article>
                            <h3>${p.nombre}</h3>
                            <div class="mito">${mitos[p.nombre]}</div>
                            <p>$${p.precio}.00</p>
                        </article>
                    `).join('')}
                </section>
            </main>

            <footer>
                MITOLOGIA GRIEGA TESA - 2026
            </footer>
        </body>
        </html>
    `);

}).listen(3000, '0.0.0.0', () => {
    console.log('MITOLOGIA GRIEGA TESA ejecutandose en el puerto 3000');
});


