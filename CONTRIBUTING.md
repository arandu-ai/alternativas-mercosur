# Contribuir a Mercosul Alternatives

¡Gracias por tu interés en contribuir! Este proyecto es un catálogo abierto de productos y servicios digitales de países del Mercosur, y toda ayuda es bienvenida.

## Cómo contribuir

### Sugerir un nuevo producto

Para agregar un producto al catálogo, abrí un issue o un pull request con la siguiente información:

- **Nombre** del producto o servicio
- **Sitio web** (URL)
- **País de origen** (debe ser miembro o asociado del Mercosur)
- **Categoría** (ver categorías existentes en `data/categories.json`)
- **Año de fundación**
- **Descripción** en los 3 idiomas (portugués, español e inglés)
- **Badges**: ¿es open source? ¿tiene plan gratuito? ¿está hospedado en el Mercosur?

El formato del producto en `data/products.json` es:

```json
{
  "id": "nombre-en-slug",
  "name": "Nombre del Producto",
  "category_ids": ["categoria"],
  "country_code": "XX",
  "website": "https://ejemplo.com",
  "year_founded": 2020,
  "badges": {
    "open_source": false,
    "free_plan": true,
    "mercosul_hosted": true
  },
  "description": {
    "pt": "Descripción en portugués.",
    "es": "Descripción en español.",
    "en": "Description in English."
  }
}
```

### Criterios de inclusión

1. El producto o servicio debe ser originario de un país miembro o asociado del Mercosur
2. Debe ser un producto digital (software, plataforma o servicio en línea)
3. Debe estar activo y en operación
4. Debe tener relevancia en el mercado regional

### Países del Mercosur

**Miembros plenos:** Argentina, Brasil, Uruguay, Paraguay, Bolivia

**Miembros asociados:** Chile, Colombia, Ecuador, Perú, Guyana, Surinam

## Corregir información

Si encontrás información incorrecta o desactualizada sobre un producto, por favor:

1. Abrí un issue describiendo el error
2. O enviá un pull request con la corrección directamente

## Mejorar el sitio

### Requisitos previos

- Un navegador web moderno
- Un servidor HTTP local (por ejemplo: `python3 -m http.server 8080`)

### Configuración local

```bash
git clone https://github.com/tu-usuario/mercosul-alternatives.git
cd mercosul-alternatives
python3 -m http.server 8080
```

Abrí `http://localhost:8080` en tu navegador.

### Estructura del proyecto

- `index.html` — Página principal (SPA shell)
- `css/` — Estilos organizados por responsabilidad
- `js/` — Módulos JavaScript (router, i18n, tema, búsqueda, páginas)
- `data/` — Datos en JSON (productos, categorías, países, traducciones)
- `assets/` — Logos e íconos

### Traducciones

Los archivos de traducción están en `data/translations/`:

- `es.json` — Español
- `pt.json` — Portugués
- `en.json` — Inglés

Para agregar o corregir una traducción, editá el archivo JSON correspondiente manteniendo las mismas claves en los tres idiomas.

## Código de conducta

- Sé respetuoso y constructivo en las discusiones
- Las contribuciones deben mantener la neutralidad del catálogo
- No se aceptan productos que no cumplan los criterios de inclusión

## Licencia

Al contribuir, aceptás que tus contribuciones serán licenciadas bajo la misma licencia del proyecto.

---

¡Gracias por ayudar a hacer crecer el ecosistema digital del Mercosur! 🌎
