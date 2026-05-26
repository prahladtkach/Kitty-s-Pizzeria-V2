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
- [Kitty's Pizzeria](https://prahladtkach.github.io/Kitty-s-Bike-Fix-Shup-v2/)
- (more soon)

---

## 📜 License

MIT. Copy, fork, share… but remember: **SHARE PIZZA TOO!**
