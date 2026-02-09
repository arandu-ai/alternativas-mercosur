# 🌎 Mercosul Alternatives

Catálogo abierto de productos y servicios digitales creados en países del Mercosur. Descubrí alternativas regionales a productos de tecnología globales y apoyá la innovación local y la soberanía digital.

🔗 **Sitio en vivo:** [mercosul-alternatives](https://tu-usuario.github.io/mercosul-alternatives/)

## Características

- **70 productos** de empresas reales del Mercosur
- **15 categorías** (Fintech, E-Commerce, Cloud, EdTech, y más)
- **11 países** incluidos (5 miembros plenos + 6 asociados)
- **3 idiomas** (Español, Portugués, Inglés)
- **Modo oscuro** con persistencia en localStorage
- **Búsqueda** con fuzzy matching en todos los idiomas
- **Filtros** por Open Source, Plan Gratuito, Hospedado en Mercosur
- **Sin frameworks** — HTML, CSS y JavaScript puro
- **Sin build step** — archivos estáticos listos para servir

## Capturas de pantalla

> Próximamente

## Inicio rápido

```bash
git clone https://github.com/tu-usuario/mercosul-alternatives.git
cd mercosul-alternatives
python3 -m http.server 8080
```

Abrí `http://localhost:8080` en tu navegador.

## Estructura del proyecto

```
mercosul-alternatives/
├── index.html                 # SPA shell (header, main, footer)
├── css/                       # Estilos (variables, reset, layout, componentes, dark mode)
├── js/
│   ├── app.js                 # Bootstrap de la aplicación
│   ├── router.js              # Router basado en hash (#/category/:slug)
│   ├── i18n.js                # Sistema de internacionalización (3 idiomas)
│   ├── theme.js               # Modo claro/oscuro
│   ├── data.js                # Carga y consulta de datos JSON
│   ├── search.js              # Búsqueda con scoring y fuzzy matching
│   ├── render.js              # Componentes compartidos (tarjetas)
│   └── pages/                 # Módulos de páginas (home, categorías, detalle, about)
├── data/
│   ├── products.json          # ~70 productos reales
│   ├── categories.json        # 15 categorías con nombres i18n
│   ├── countries.json         # 11 países del Mercosur
│   └── translations/          # Cadenas UI (es.json, pt.json, en.json)
└── assets/                    # Logo del Mercosur e íconos SVG
```

## Categorías

| Categoría | Productos |
|-----------|-----------|
| Fintech & Bancos Digitales | Nubank, Banco Inter, C6 Bank, Ualá, Nequi, PagBank, y más |
| Servicios de Pago | Mercado Pago, PagSeguro, PicPay, Stone, EBANX, dLocal, y más |
| E-Commerce | Mercado Libre, Nuvemshop, VTEX, Tray, Loja Integrada, Olist |
| Cloud & Hosting | Magalu Cloud, Locaweb, KingHost, Skyone, TOTVS Cloud |
| Mensajería & Chat | Rocket.Chat, Zenvia, Blip, RD Station Conversas |
| EdTech & Educación | Hotmart, Descomplica, Platzi, Crehana, Alura |
| Delivery de Comida | iFood, Rappi, PedidosYa, Aiqfome, Delivery Much |
| Transporte & Movilidad | 99, Cabify, inDrive, Tembici |
| Marketing & CRM | RD Station, Sympla, Zenvia, Dinamize |
| Gestión de Proyectos | Pipefy, Runrun.it, Conta Azul, Omie, Bling |
| RRHH & Reclutamiento | Gupy, Catho, Vagas.com, Revelo |
| Sistemas ERP | TOTVS, Omie, Bling, Conta Azul |
| Streaming de Video | Globoplay, Telecine Play, PlayPlus |
| Streaming de Música | Sua Música, Palco MP3 |
| Correo Electrónico | Locaweb, UOL Host, KingHost |

## Países del Mercosur

**Miembros plenos:** 🇦🇷 Argentina · 🇧🇷 Brasil · 🇺🇾 Uruguay · 🇵🇾 Paraguay · 🇧🇴 Bolivia

**Miembros asociados:** 🇨🇱 Chile · 🇨🇴 Colombia · 🇪🇨 Ecuador · 🇵🇪 Perú · 🇬🇾 Guyana · 🇸🇷 Surinam

## Stack técnico

- **HTML5** — Estructura semántica
- **CSS3** — Custom properties, Grid, Flexbox, modo oscuro
- **JavaScript ES Modules** — Sin frameworks, sin dependencias
- **JSON** — Datos cargados en tiempo de ejecución
- **GitHub Pages** — Deploy estático con routing basado en hash

## Contribuir

¡Las contribuciones son bienvenidas! Leé [CONTRIBUTING.md](CONTRIBUTING.md) para más detalles sobre cómo agregar productos, corregir información o mejorar el sitio.

## Licencia

Este proyecto es de código abierto. Ver [LICENSE](LICENSE) para más detalles.
