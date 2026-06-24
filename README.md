# Nexara — Landing Page

## Estructura del proyecto

```
nexara/
├── index.html        ← Solo estructura HTML (no tocar para editar contenido)
├── content.js        ← ✏️  ARCHIVO PRINCIPAL: todo el contenido editable
├── css/
│   └── styles.css    ← Estilos y diseño visual (no tocar para editar contenido)
└── js/
    └── renderer.js   ← Lee content.js y construye la página automáticamente
```

---

## ¿Cómo editar el contenido?

**Solo modificá `content.js`.**  
Ese archivo contiene todas las secciones como un objeto JavaScript comentado.

### Ejemplos rápidos

**Cambiar el nombre de la empresa:**
```js
brand: {
  name: "MiEmpresa",   // ← cambiá esto
  tagline: "Automatización e IA para empresas",
},
```

**Agregar un servicio:**
```js
items: [
  // ... los existentes ...
  {
    icon: "🧠",
    title: "Mi nuevo servicio",
    description: "Descripción del servicio.",
    tag: "Categoría",
  },
],
```

**Cambiar precios:**
```js
{ name: "Starter", price: "$299", period: "/ mes", ... }
```

**Agregar un testimonio:**
```js
{
  stars: 5,
  quote: "Excelente servicio, lo recomiendo.",
  name: "Juan Pérez",
  role: "CEO · Mi Empresa",
  initials: "JP",
},
```

**Marcar un plan como popular:**
```js
{ name: "Pro", ..., popular: true }
// Solo uno puede tener popular: true a la vez
```

---

## Cómo correrlo localmente

Abrí `index.html` directamente en el navegador, o usá un servidor local:

```bash
# Con Python
python3 -m http.server 8080

# Con Node.js (npx)
npx serve .
```

Luego abrí `http://localhost:8080` en el navegador.

---

## Lo que NO necesitás editar

| Archivo         | Para qué sirve                         |
|-----------------|----------------------------------------|
| `index.html`    | Esqueleto HTML (secciones vacías)      |
| `css/styles.css`| Colores, tipografías, layout, animaciones |
| `js/renderer.js`| Convierte `content.js` en HTML real   |
