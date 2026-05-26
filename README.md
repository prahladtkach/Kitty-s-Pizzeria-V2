# 🍕 Kitty's Pizzeria 😺

**WE HAZ PIZZA. U HAZ HUNGRY. PURRFECT MATCH.**

---

## 📖 About

Official repo for *Kitty's Pizzeria* — a fictional pizzeria website built as a creative project, part of the larger "Kitty's" universe.

---

## ✨ Featurez (v4)

- 🌍 **i18n trilingüe**: EN / ES / LOLcat con dropdown selector y persistencia en localStorage
- 📱 **Responsive mobile-first** con breakpoints en 900px y 540px
- 🎨 **Sistema de diseño** con CSS variables (colores, spacing, sombras, transiciones)
- 🍕 **Pizza interactiva**: gira lentamente, al click acelera con velocidad acumulativa (con tope), + scale "salto" — controlado por JS
- 📊 **Stats con contador animado**: velocidad constante (247 y 5 se sienten parejos), trigger al scroll, re-anima al click. El 24/7 queda estático.
- 🏷️ **Cards con badges** estilo magazine (MOST POPULAR, NEW, CHEF'S CHOICE, DIVISIVE...)
- 🔍 **Filtros de menú** por categoría (Classics, Spicy, Veggie, New) con JS vanilla
- 💬 **Testimonios** de personajes ficticios (L Lawliet, Roronoa Zoro, Anonymous Visitor)
- 🗺️ **Mapa de Google** con disclaimer aclarando que es ubicación de demostración
- 👥 **About con timeline** de la historia + sección "Meet the team" con 5 cards (4 placeholders para reemplazar con fotos reales)

---

## 📁 Estructura de archivos

```
kittys_pizzeria/
├── index.html              # Homepage
├── index.css               # Estilos globales + homepage
├── menu.html               # Página de menú
├── menu.css                # Estilos del menú
├── about.html              # Página About con historia + team
├── about.css               # Estilos del about
├── i18n.js                 # Sistema de traducciones (3 idiomas)
├── script.js               # Contador stats + pizza spin acumulativo
├── README.md               # Este archivo
└── images/
    ├── KittyPizzeriaLogo.png    # Logo (PNG por mejor compresión de transparencia)
    ├── KittyPizzeriaIcon.png    # Favicon
    ├── pizza.webp                # Hero (75% más liviano que JPG)
    ├── kitty_chef.webp           # About hero (38% más liviano que JPG)
    └── [versiones .jpg de fallback]
```

---

## 🚀 Cómo correrlo

```bash
git clone https://github.com/prahladtkach/Kitty-s-Pizzeria.git
cd Kitty-s-Pizzeria
# Abrir index.html en el navegador, o:
python3 -m http.server 8000
# Visitar http://localhost:8000
```

---

## 🎨 Sistema de diseño

- **Display font**: Bagel Fat One (Google Fonts) — gorda, redondeada, perfecta para pizzería
- **Body**: Quicksand (Google Fonts) — legible, friendly
- **Acentos handwritten**: Indie Flower
- **Paleta**: tomato red, mozzarella, basil green, cheese yellow, oven charcoal, playful pink, cream
- **Spacing scale**: tokens `--sp-1` a `--sp-16`

---

## 🌍 Sistema de traducciones

Las traducciones viven en `i18n.js` como un objeto plano `TRANSLATIONS = { en: {...}, es: {...}, lolcat: {...} }`. Los elementos HTML se marcan con `data-i18n="key.path"` y el script los reemplaza al cargar y al cambiar de idioma.

El idioma se persiste en `localStorage` como `kittys_lang`. Default: `en`.

---

## 🐱 Universe

Kitty's Pizzeria forma parte del universo "Kitty's", un set de proyectos lúdicos en GitHub Pages:
- [Kitty's Bike Fix Shop](https://prahladtkach.github.io/Kitty-s-Bike-Fix-Shup-v2/)
- Kitty's Pizzeria
- (more soon)

---

## 📜 License

MIT. Copy, fork, share… but remember: **SHARE PIZZA TOO!**
