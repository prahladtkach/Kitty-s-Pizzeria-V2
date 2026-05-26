// ===================================================
// KITTY'S PIZZERIA — i18n (Internationalization)
// Idiomas: EN (default), ES, LOLCAT
// ===================================================

const TRANSLATIONS = {
  en: {
    // Navbar
    "nav.home": "HOME",
    "nav.menu": "MENU",
    "nav.about": "ABOUT US",
    "nav.contact": "CONTACT",
    "nav.delivery": "DELIVERY",
    "nav.lang": "Language",

    // Hero
    "hero.tag": "~ purrfect since 2025 ~",
    "hero.title.1": "The",
    "hero.title.2": "best",
    "hero.title.3": "pizza in the world!",
    "hero.subtitle": "Made with ♥ and the freshest ingredients. Want a classic Margherita or your own special cheeseburger—I mean pizza? We've got you covered. Come grab a slice of happiness!",
    "hero.btn.menu": "SEE THE MENU →",
    "hero.btn.why": "WHY KITTY'S?",
    "hero.sticker.adj": "FRESH",
    "hero.sticker.percent": "100%",
    "hero.sticker.meow": "MEOW",

    // Stats
    "stats.1.label": "PIZZAS SERVED",
    "stats.2.label": "KITTY EMPLOYEES",
    "stats.3.label": "MEOW APPROVED",
    "stats.4.label": "DELIVERY",

    // Featured pizzas
    "featured.eyebrow": "~ the hall of fame ~",
    "featured.title": "Most popular pizzas",
    "featured.subtitle": "The ones that make kittens purr the loudest. Approved by your favorite customers.",
    "featured.cta": "SEE MENU →",

    "pizza.margherita.badge": "MOST POPULAR",
    "pizza.margherita.title": "Margherita Pizza",
    "pizza.margherita.desc": "Classic pizza with tomato sauce, mozzarella, and fresh basil leaves. Simple. Iconic. Purrfect.",
    "pizza.pepperoni.badge": "CHEF'S CHOICE",
    "pizza.pepperoni.title": "Pepperoni Pizza",
    "pizza.pepperoni.desc": "Topped with spicy pepperoni and stretchy mozzarella. The kitties' favorite for movie night.",
    "pizza.cheeseburger.badge": "NEW",
    "pizza.cheeseburger.title": "Cheeseburger Pizza",
    "pizza.cheeseburger.desc": "Cheeseburger toppings on a pizza base. Because why not? Two foods, one slice.",
    "pizza.veggie.badge": "VEGGIE",
    "pizza.veggie.title": "Veggie Pizza",
    "pizza.veggie.desc": "Loaded with the freshest vegetables and mozzarella. Healthy-ish. Still delicious.",
    "pizza.bbq.title": "BBQ Chicken Pizza",
    "pizza.bbq.desc": "Grilled chicken, BBQ sauce, and red onions on a cheesy base. Sweet, smoky, savory.",
    "pizza.hawaiian.badge": "DIVISIVE",
    "pizza.hawaiian.title": "Hawaiian Pizza",
    "pizza.hawaiian.desc": "A tropical delight with ham, pineapple, and mozzarella. Does pineapple belong? We say yes.",

    // Why Us
    "why.eyebrow": "~ why choose us ~",
    "why.title": "Because kitties don't lie",
    "why.subtitle": "What makes Kitty's the best pizzeria in town? Glad you asked.",
    "why.1.title": "Freshest ingredients",
    "why.1.desc": "We pick our tomatoes every morning with little paws. No cans. No frozen stuff. Just fresh.",
    "why.2.title": "Stretchy cheese",
    "why.2.desc": "Our mozzarella stretches for miles. Scientifically proven. (By kitties.)",
    "why.3.title": "Kitty approved",
    "why.3.desc": "Every recipe taste-tested by 5 kitties. They don't eat pizza, but their opinion counts.",
    "why.4.title": "Fast delivery",
    "why.4.desc": "Pizza on demand, 24/7. Order at 3am. We deliver. We don't judge. Maybe a little.",

    // Testimonials
    "test.eyebrow": "~ what people say ~",
    "test.title": "Testimonials",
    "test.subtitle": "Real customers. Real positive reviews. (Some may be fictional. Mostly.)",
    "test.1.text": "\"The Margherita has a 99.7% probability of bringing happiness to my life. I have calculated this. Would order again.\"",
    "test.1.name": "L Lawliet",
    "test.1.role": "Detective / pizza enthusiast",
    "test.2.text": "\"I got lost on the way to the pizzeria 3 times. When I finally arrived, the kitties let me pet them and gave me extra cheese. 10/10.\"",
    "test.2.name": "Roronoa Zoro",
    "test.2.role": "Swordsman / navigationally challenged",
    "test.3.text": "\"I don't eat pizza but the atmosphere is perfect for contemplating existence. Also the kitties are very educational.\"",
    "test.3.name": "Pizza Cat Lover 8000",
    "test.3.role": "Philosopher",

    // Map / Find us
    "map.eyebrow": "~ find us ~",
    "map.title": "Come visit the kitties!",
    "map.subtitle": "We're waiting with hot ovens and cheese ready. Bring your appetite.",
    "map.disclaimer": "* This is a demo location — Kitty's Pizzeria is a fictional brand.",

    // Footer
    "footer.crew": "Find the kitty crew on the web!",
    "footer.copyright": "© 2026 Kitty's Pizzeria. All rights reserved.",
    "footer.made": "Made with ♥ in the Kitty's universe.",
    // Contact page
    "contact.eyebrow": "~ send us a meow ~",
    "contact.title": "Hungry for <span class=\"accent\">pizza</span>?",
    "contact.intro": "Got a question? Want a custom pizza we don't have on the menu? Or just want to tell us our basil looks extra green today? Send us a meow! Our team of professional pizzaiolo cats is always ready to help — after a quick nap, of course.",
    "contact.hours.label": "HOURS",
    "contact.hours.value": "Open 24/7. Naps in between.",
    "contact.location.label": "LOCATION",
    "contact.location.value": "We deliver — anywhere in town!",
    "contact.response.label": "RESPONSE TIME",
    "contact.response.value": "After we finish chasing the laser pointer. Usually under 24h.",
    "form.title": "Send us a <span class=\"accent\">Meow</span>",
    "form.name.label": "YOUR NAME",
    "form.name.placeholder": "McKitty",
    "form.email.label": "YOUR EMAIL",
    "form.email.placeholder": "meow@gmeow.com",
    "form.subject.label": "REASON",
    "form.subject.custom": "Custom pizza request",
    "form.subject.question": "General question",
    "form.subject.feedback": "Feedback / suggestion",
    "form.subject.other": "Something else",
    "form.message.label": "YOUR MESSAGE",
    "form.message.placeholder": "I'd like a pizza with extra cheese and a sprinkle of catnip...",
    "form.newsletter": "Send me pizza updates and kitty news!",
    "form.submit": "SEND MEOW 🐾",


    // Menu page
    "menu.hero.eyebrow": "~ the full selection ~",
    "menu.hero.title": "Our menu",
    "menu.hero.subtitle": "Every pizza is handmade with love, kneaded by little kitty paws. Pick your favorite!",
    "menu.filter.all": "ALL PIZZAS",
    "menu.filter.classic": "CLASSICS",
    "menu.filter.spicy": "SPICY",
    "menu.filter.veggie": "VEGGIE",
    "menu.filter.new": "NEW",
    "menu.cta.title": "Hungry yet?",
    "menu.cta.subtitle": "Choose your favorite pizza and we'll bring it to your door — fast, hot, and ready to enjoy.",
    "menu.cta.order": "ORDER DELIVERY →",
    "menu.cta.questions": "Got questions or want a custom pizza? Visit our",
    "menu.cta.contact": "contact page",
    "menu.cta.questions2": ". (Pizzas only — we don't do sushi.)",
    "menu.seemore.text": "Looking for our Kitty Originals, dessert pizzas and more?",
    "menu.seemore.btn": "SEE ALL PIZZAS →",

    // Tags
    "tag.classic": "CLASSIC",
    "tag.spicy": "SPICY",
    "tag.veggie": "VEGGIE",
    "tag.new": "NEW",

    // About page
    "about.hero.eyebrow": "~ our story ~",
    "about.hero.title": "Meet the kitties",
    "about.hero.subtitle": "How a tiny calico cat with a chef's hat ended up serving the best pizza in town.",
    "about.story.1.title": "It started in a small kitchen",
    "about.story.1.text": "In 2025, a tiny calico kitten named Kitty wandered into an old wood-fired oven in a quiet neighborhood. He didn't know how he got there. He didn't speak a single word of Italian. But he had one thing: an unshakable conviction that pizza should make people happy.",
    "about.story.2.title": "The first margherita",
    "about.story.2.text": "Her first attempt was a disaster. Too much basil, not enough cheese, and the dough was, frankly, sad. But Kitty didn't give up. She practiced every day, observing nonnas through the windows of pizzerias across the city, learning by watching, sniffing, and occasionally tasting (a little).",
    "about.story.3.title": "The kitty crew grows",
    "about.story.3.text": "Word spread fast. Other cats with culinary dreams showed up at the door of the tiny kitchen. Soon there were five: Kitty at the wood oven, two prep cats handling sauces and toppings, one delivery cat named Michi with extraordinary endurance, and one supervisor cat whose only job was to nap on the register and ensure quality.",
    "about.story.4.title": "What we believe",
    "about.story.4.text": "Pizza is a small, ordinary miracle. Hot dough, melted cheese, the smell of basil that fills a room. We believe in slow ingredients, fast service, and that everyone deserves a slice of happiness. We're a Kitty's project, part of a small universe of weird, lovingly built things made by humans (and at least one cat).",
    "about.values.title": "What we care about",
    "about.values.1.title": "Quality before quantity",
    "about.values.1.desc": "We'd rather serve 50 great pizzas than 500 mediocre ones.",
    "about.values.2.title": "Happy people",
    "about.values.2.desc": "If you don't leave smiling, we failed at our job.",
    "about.values.3.title": "Honest prices",
    "about.values.3.desc": "No hidden fees, no tricks. The price you see is the price you pay.",
    "about.values.4.title": "Made with love",
    "about.values.4.desc": "Literally. Every pizza is approved by at least one purring kitty.",
    "about.portrait.caption": "Kitty 🐱",
    "about.team.eyebrow": "~ meet the kitty crew ~",
    "about.team.title": "The team behind the pizzas",
    "about.team.subtitle": "Five cats. Five jobs. One mission: feed everyone.",
    "about.team.1.role": "PIZZAIOLO · HEAD CHEF",
    "about.team.1.name": "Kitty",
    "about.team.1.bio": "The one who started it all. Hand-stretches every base, watches every fire.",
    "about.team.2.role": "SOUS CHEF · PREP COOK",
    "about.team.2.name": "Michiel Corleone",
    "about.team.2.bio": "Salsa-maker, dough-kneader, topping-arranger. Always chopping herbs with surgical precision.",
    "about.team.3.role": "SERVER · FRONT OF HOUSE",
    "about.team.3.name": "Biscuit",
    "about.team.3.bio": "The friendly face. Remembers every regular. Carries plates with the grace of a tiny gentleman.",
    "about.team.4.role": "DELIVERY DRIVER",
    "about.team.4.name": "Rocket",
    "about.team.4.bio": "Never late. Never lost. Brings pizzas across the city at impossible speeds. Lives for the open road.",
    "about.team.5.role": "CASHIER · MANAGER",
    "about.team.5.name": "Nina",
    "about.team.5.bio": "Runs the register with an eye on every order. Knows the menu by heart. Will judge your card silently.",
    "about.team.note": "🐾 Photos coming soon — these placeholders will be replaced by the actual kitty portraits."
  },

  es: {
    // Navbar
    "nav.home": "INICIO",
    "nav.menu": "MENÚ",
    "nav.about": "NOSOTROS",
    "nav.contact": "CONTACTO",
    "nav.delivery": "DELIVERY",
    "nav.lang": "Idioma",

    // Hero
    "hero.tag": "~ purrfect desde 2025 ~",
    "hero.title.1": "La",
    "hero.title.2": "mejor",
    "hero.title.3": "pizza del mundo!",
    "hero.subtitle": "Hecha con ♥ y los ingredientes más frescos. ¿Querés una clásica Margherita o tu propia pizza especial con cheeseburger? Te tenemos cubierto. ¡Vení por una porción de felicidad!",
    "hero.btn.menu": "VER EL MENÚ →",
    "hero.btn.why": "¿POR QUÉ KITTY'S?",
    "hero.sticker.adj": "FRESCA",
    "hero.sticker.percent": "100%",
    "hero.sticker.meow": "MIAU",

    // Stats
    "stats.1.label": "PIZZAS SERVIDAS",
    "stats.2.label": "GATITOS EMPLEADOS",
    "stats.3.label": "APROBADAS MIAU",
    "stats.4.label": "DELIVERY",

    // Featured pizzas
    "featured.eyebrow": "~ el salón de la fama ~",
    "featured.title": "Las más populares",
    "featured.subtitle": "Las que hacen ronronear más fuerte a los gatitos. Aprobadas por tus clientes favoritos.",
    "featured.cta": "VER MENÚ →",

    "pizza.margherita.badge": "LA MÁS POPULAR",
    "pizza.margherita.title": "Pizza Margherita",
    "pizza.margherita.desc": "Pizza clásica con salsa de tomate, mozzarella y hojas de albahaca fresca. Simple. Icónica. Purrfecta.",
    "pizza.pepperoni.badge": "ELEGIDA DEL CHEF",
    "pizza.pepperoni.title": "Pizza de Pepperoni",
    "pizza.pepperoni.desc": "Cubierta con pepperoni picante y mozzarella elástica. La favorita de los gatitos para la noche de película.",
    "pizza.cheeseburger.badge": "NUEVA",
    "pizza.cheeseburger.title": "Pizza Cheeseburger",
    "pizza.cheeseburger.desc": "Toppings de hamburguesa sobre una base de pizza. ¿Por qué no? Dos comidas, una porción.",
    "pizza.veggie.badge": "VEGGIE",
    "pizza.veggie.title": "Pizza Veggie",
    "pizza.veggie.desc": "Cargada con los vegetales más frescos y mozzarella. Saludable-ish. Igual deliciosa.",
    "pizza.bbq.title": "Pizza BBQ Chicken",
    "pizza.bbq.desc": "Pollo grillado, salsa BBQ y cebolla morada sobre base de queso. Dulce, ahumada, sabrosa.",
    "pizza.hawaiian.badge": "POLÉMICA",
    "pizza.hawaiian.title": "Pizza Hawaiana",
    "pizza.hawaiian.desc": "Una delicia tropical con jamón, ananá y mozzarella. ¿El ananá pertenece en la pizza? Nosotros decimos que sí.",

    // Why Us
    "why.eyebrow": "~ por qué elegirnos ~",
    "why.title": "Porque los gatitos no mienten",
    "why.subtitle": "¿Qué hace de Kitty's la mejor pizzería de la ciudad? Qué bueno que preguntás.",
    "why.1.title": "Ingredientes frescos",
    "why.1.desc": "Elegimos nuestros tomates cada mañana con patitas chiquitas. Sin enlatados. Sin congelados. Solo fresco.",
    "why.2.title": "Queso elástico",
    "why.2.desc": "Nuestra mozzarella se estira por kilómetros. Científicamente comprobado. (Por gatitos.)",
    "why.3.title": "Aprobado por gatitos",
    "why.3.desc": "Cada receta probada por 5 gatitos. No comen pizza, pero su opinión cuenta.",
    "why.4.title": "Delivery rápido",
    "why.4.desc": "Pizza on demand, 24/7. Pedí a las 3am. Llevamos. No juzgamos. Bueno, un poquito.",

    // Testimonials
    "test.eyebrow": "~ lo que dice la gente ~",
    "test.title": "Testimonios",
    "test.subtitle": "Clientes reales. Reseñas positivas reales. (Algunas pueden ser ficticias. La mayoría.)",
    "test.1.text": "\"La Margherita tiene un 99.7% de probabilidad de traer felicidad a mi vida. He calculado esto. Pediría de nuevo.\"",
    "test.1.name": "L Lawliet",
    "test.1.role": "Detective / entusiasta de la pizza",
    "test.2.text": "\"Me perdí 3 veces yendo a la pizzería. Cuando finalmente llegué, los gatitos me dejaron acariciarlos y me dieron queso extra. 10/10.\"",
    "test.2.name": "Roronoa Zoro",
    "test.2.role": "Espadachín / sentido de orientación cuestionable",
    "test.3.text": "\"No como pizza pero el ambiente es perfecto para contemplar la existencia. Además los gatitos son muy educativos.\"",
    "test.3.name": "Pizza Cat Lover 8000",
    "test.3.role": "Filósofo",

    // Map / Find us
    "map.eyebrow": "~ encontranos ~",
    "map.title": "¡Vení a visitar a los gatitos!",
    "map.subtitle": "Te esperamos con los hornos calientes y el queso listo. Traé apetito.",
    "map.disclaimer": "* Esta ubicación es solo de muestra — Kitty's Pizzeria es una marca ficticia.",

    // Footer
    "footer.crew": "¡Encontrá al equipo en la web!",
    "footer.copyright": "© 2026 Kitty's Pizzeria. Todos los derechos reservados.",
    "footer.made": "Hecho con ♥ en el universo Kitty's.",
    // Contact page
    "contact.eyebrow": "~ mandanos un maullido ~",
    "contact.title": "¿Te dió hambre de <span class=\"accent\">pizza</span>?",
    "contact.intro": "¿Tenés una pregunta? ¿Querés una pizza personalizada que no está en el menú? ¿O solo querés decirnos que la albahaca se ve extra verde hoy? ¡Mandanos un maullido! Nuestro equipo de gatitos pizzaiolo profesionales siempre está listo para ayudar — después de una siestita, claro.",
    "contact.hours.label": "HORARIO",
    "contact.hours.value": "Abierto 24/7. Siestas entre medio.",
    "contact.location.label": "UBICACIÓN",
    "contact.location.value": "¡Hacemos delivery a toda la ciudad!",
    "contact.response.label": "TIEMPO DE RESPUESTA",
    "contact.response.value": "Después de terminar de perseguir el puntero láser. Usualmente menos de 24h.",
    "form.title": "Mandanos un <span class=\"accent\">Maullido</span>",
    "form.name.label": "TU NOMBRE",
    "form.name.placeholder": "McKitty",
    "form.email.label": "TU EMAIL",
    "form.email.placeholder": "miau@gmeow.com",
    "form.subject.label": "MOTIVO",
    "form.subject.custom": "Pizza personalizada",
    "form.subject.question": "Consulta general",
    "form.subject.feedback": "Comentario / sugerencia",
    "form.subject.other": "Otra cosa",
    "form.message.label": "TU MENSAJE",
    "form.message.placeholder": "Quisiera una pizza con queso extra y un toque de menta gatera...",
    "form.newsletter": "¡Mandame novedades de pizzas y gatitos!",
    "form.submit": "ENVIAR MIAU 🐾",


    // Menu page
    "menu.hero.eyebrow": "~ la selección completa ~",
    "menu.hero.title": "Nuestro menú",
    "menu.hero.subtitle": "Cada pizza está hecha a mano con amor, amasada por patitas de gatito. ¡Elegí tu favorita!",
    "menu.filter.all": "TODAS",
    "menu.filter.classic": "CLÁSICAS",
    "menu.filter.spicy": "PICANTES",
    "menu.filter.veggie": "VEGGIE",
    "menu.filter.new": "NUEVAS",
    "menu.cta.title": "¿Te dió hambre?",
    "menu.cta.subtitle": "Elegí tu pizza favorita y la llevamos a tu puerta — rápido, caliente y lista para disfrutar.",
    "menu.cta.order": "PEDIR DELIVERY →",
    "menu.cta.questions": "¿Tenés dudas o querés una pizza personalizada? Visitá nuestra",
    "menu.cta.contact": "página de contacto",
    "menu.cta.questions2": ". (Solo pizzas — no hacemos sushi.)",
    "menu.seemore.text": "¿Buscás nuestras Kitty Originals, pizzas dulces y más?",
    "menu.seemore.btn": "VER TODAS LAS PIZZAS →",

    // Tags
    "tag.classic": "CLÁSICA",
    "tag.spicy": "PICANTE",
    "tag.veggie": "VEGGIE",
    "tag.new": "NUEVA",

    // About page
    "about.hero.eyebrow": "~ nuestra historia ~",
    "about.hero.title": "Conocé a los gatitos",
    "about.hero.subtitle": "Cómo un pequeño gato calicó con gorro de chef terminó sirviendo la mejor pizza del barrio.",
    "about.story.1.title": "Empezó en una pequeña cocina",
    "about.story.1.text": "En 2025, una pequeña gata calicó llamada Kitty se metió en un viejo horno de leña en un barrio tranquilo. No sabía cómo había llegado ahí. No hablaba ni una palabra de italiano. Pero tenía una sola cosa: una convicción inquebrantable de que la pizza debe hacer feliz a la gente.",
    "about.story.2.title": "La primera margherita",
    "about.story.2.text": "Su primer intento fue un desastre. Demasiada albahaca, poco queso, y la masa estaba, francamente, triste. Pero Kitty no se rindió. Practicó todos los días, observando a las nonnas a través de las ventanas de las pizzerías de la ciudad, aprendiendo mirando, olfateando y ocasionalmente probando (un poquito).",
    "about.story.3.title": "El equipo de gatitos crece",
    "about.story.3.text": "La noticia corrió rápido. Otros gatos con sueños culinarios aparecieron en la puerta de la pequeña cocina. Pronto eran cinco: Kitty en el horno de leña, dos gatitos de preparación encargados de salsas y toppings, un gatito repartidor llamado Michi con resistencia extraordinaria, y un gatito supervisor cuyo único trabajo era dormir la siesta sobre la caja y garantizar la calidad.",
    "about.story.4.title": "En qué creemos",
    "about.story.4.text": "La pizza es un pequeño milagro común. Masa caliente, queso derretido, el aroma de albahaca que llena la habitación. Creemos en ingredientes lentos, servicio rápido, y en que todos merecen una porción de felicidad. Somos un proyecto Kitty's, parte de un pequeño universo de cosas raras y hechas con amor por humanos (y al menos un gato).",
    "about.values.title": "Lo que nos importa",
    "about.values.1.title": "Calidad antes que cantidad",
    "about.values.1.desc": "Preferimos servir 50 pizzas excelentes que 500 mediocres.",
    "about.values.2.title": "Gente feliz",
    "about.values.2.desc": "Si no te vas sonriendo, fallamos en nuestro trabajo.",
    "about.values.3.title": "Precios honestos",
    "about.values.3.desc": "Sin cargos ocultos, sin trampas. El precio que ves es el que pagás.",
    "about.values.4.title": "Hecho con amor",
    "about.values.4.desc": "Literalmente. Cada pizza es aprobada por al menos un gatito ronroneante.",
    "about.portrait.caption": "Kitty 🐱",
    "about.team.eyebrow": "~ conocé al equipo ~",
    "about.team.title": "El equipo detrás de las pizzas",
    "about.team.subtitle": "Cinco gatitos. Cinco roles. Una sola misión: alimentar a todos.",
    "about.team.1.role": "PIZZAIOLO · CHEF PRINCIPAL",
    "about.team.1.name": "Kitty",
    "about.team.1.bio": "El que empezó todo esto. Estira cada masa a mano, cuida cada horno.",
    "about.team.2.role": "SOUS CHEF · PREPARACIÓN",
    "about.team.2.name": "Michiel Corleone",
    "about.team.2.bio": "Hace salsas, amasa, acomoda los toppings. Pica hierbas con precisión quirúrgica.",
    "about.team.3.role": "MESERO · ATENCIÓN AL PÚBLICO",
    "about.team.3.name": "Biscuit",
    "about.team.3.bio": "La cara amable. Se acuerda de cada cliente regular. Lleva los platos con la elegancia de un pequeño caballero.",
    "about.team.4.role": "REPARTIDOR · DELIVERY",
    "about.team.4.name": "Rocket",
    "about.team.4.bio": "Nunca llega tarde. Nunca se pierde. Lleva pizzas por toda la ciudad a velocidades imposibles. Vive para la ruta.",
    "about.team.5.role": "CAJERA · MANAGER",
    "about.team.5.name": "Nina",
    "about.team.5.bio": "Maneja la caja con ojo en cada pedido. Sabe el menú de memoria. Te juzga la tarjeta en silencio.",
    "about.team.note": "🐾 Las fotos están en camino — estos placeholders se van a reemplazar con los retratos reales de los gatitos."
  },

  lolcat: {
    // Navbar
    "nav.home": "HOMEZ",
    "nav.menu": "MENUZ",
    "nav.about": "ABOUTZ US",
    "nav.contact": "MEOW US",
    "nav.delivery": "DELIVERIEZ",
    "nav.lang": "Languij",

    // Hero
    "hero.tag": "~ purrfect since 2025 ~",
    "hero.title.1": "Teh",
    "hero.title.2": "bestest",
    "hero.title.3": "pizza in da wurl!",
    "hero.subtitle": "Made wif ♥ an teh freshest noms. U wantz a klassik Margherita or ur own speshul cheezburger—I mean pizza? We haz u covrd. Come getz a slice of happiez!",
    "hero.btn.menu": "CLICK HEREZ 4 YUMMY FUD →",
    "hero.btn.why": "WHY KITTY'S?",
    "hero.sticker.adj": "FRESH",
    "hero.sticker.percent": "100%",
    "hero.sticker.meow": "MEOW",

    // Stats
    "stats.1.label": "PIZZAZ SERVD",
    "stats.2.label": "KITTY EMPLOYEEZ",
    "stats.3.label": "MEOW APPROVED",
    "stats.4.label": "DELIVERIEZ",

    // Featured pizzas
    "featured.eyebrow": "~ teh hall of fame ~",
    "featured.title": "Most popular pizzaz",
    "featured.subtitle": "Teh ones dat make kittehs purr loudest. Aprov'd by ur favorite klients.",
    "featured.cta": "SEE FULL MENUZ →",

    "pizza.margherita.badge": "MOAST POPULAR",
    "pizza.margherita.title": "Margherita Pizza",
    "pizza.margherita.desc": "Klassik pizza wif tomato sauce, mozzarella cheez, an fresh basil leefs. Simpul. Iconik. Purrfect.",
    "pizza.pepperoni.badge": "CHEFFY APPROV'D",
    "pizza.pepperoni.title": "Pepperoni Pizza",
    "pizza.pepperoni.desc": "Topp'd wif spicy pepperoni an stretchy mozzarella. Da kittehz fav 4 movie nite.",
    "pizza.cheeseburger.badge": "NEW",
    "pizza.cheeseburger.title": "Cheeseburger Pizza",
    "pizza.cheeseburger.desc": "Cheezburger toppingz on a pizza base. Bcoz wai not? Two foodz, one slise.",
    "pizza.veggie.badge": "VEGGIE",
    "pizza.veggie.title": "Veggie Pizza",
    "pizza.veggie.desc": "Load'd wif freshest veggies an mozzarella. Healthy-ish. Still yummy.",
    "pizza.bbq.title": "BBQ Chicken Pizza",
    "pizza.bbq.desc": "Grilld chicken, BBQ sauce, an red onionz on a cheezy base. Sweet, smoky, savory.",
    "pizza.hawaiian.badge": "DIVISIVE",
    "pizza.hawaiian.title": "Hawaiian Pizza",
    "pizza.hawaiian.desc": "Tropical delite wif ham, pineapple an mozzarella. Do pineapple belong? We say yes.",

    // Why Us
    "why.eyebrow": "~ wai chooz uz ~",
    "why.title": "Bcoz kittehs no lie",
    "why.subtitle": "Wat makez Kitty's da bestest pizzeria in towns? Glad u askd.",
    "why.1.title": "Freshest noms",
    "why.1.desc": "We pick teh tomatoes evry mornin wif lil paws. No can. No frozen. Just fresh.",
    "why.2.title": "Stretchy cheez",
    "why.2.desc": "Our mozzarella stretch 4 milez. Scientifically prov'd. (By kittehs.)",
    "why.3.title": "Kitteh approv'd",
    "why.3.desc": "Every recipe taste-tested by 5 kittehs. They no eat pizza but theyr opinion countz.",
    "why.4.title": "Fast deliveriez",
    "why.4.desc": "24/7 pizza on demand. Order at 3am. We deliver. We dont judge. Maybe a lil.",

    // Testimonials
    "test.eyebrow": "~ wat peeplez sayz ~",
    "test.title": "Testymoanials",
    "test.subtitle": "Reel klients. Reel pawsitive reviewz. (Sum may be fictional. Mostly.)",
    "test.1.text": "\"Teh Margherita haz a 99.7% probability of bringin happiez 2 mi life. I haz calculated. Wud order again.\"",
    "test.1.name": "L Lawliet",
    "test.1.role": "Detectiv / pizza enjoyer",
    "test.2.text": "\"I gotz lost on teh way 2 da pizzeria 3 timez. When I finally arriv'd, teh kittehs let me pet dem an gave me xtra cheez. 10/10.\"",
    "test.2.name": "Roronoa Zoro",
    "test.2.role": "Swordsman / navigationally challenged",
    "test.3.text": "\"I dont eat pizza but teh ambient iz purrfect 4 contemplatin existenz. Also teh kittehs r veri educational.\"",
    "test.3.name": "Pizza Cat Lover 8000",
    "test.3.role": "Philosophizer",

    // Map / Find us
    "map.eyebrow": "~ findz uz ~",
    "map.title": "Comez visit teh kittehs!",
    "map.subtitle": "We iz waitin wif ovens hot an cheez ready. Bring ur appetite.",
    "map.disclaimer": "* Dis location iz fake — Kitty's Pizzeria iz a made-up brand.",

    // Footer
    "footer.crew": "Kitteh crew iz on teh interwebz!",
    "footer.copyright": "© 2026 Kitty's Pizzeria. ALL DA RITEZ BELONGZ 2 US, NO STEAL PLZ.",
    "footer.made": "Made wif ♥ in teh Kitty's univerz.",
    // Contact page
    "contact.eyebrow": "~ send uz a meowssage ~",
    "contact.title": "Hungerz 4 <span class=\"accent\">pizza</span>?",
    "contact.intro": "Got a kwestshun? Want a custom pizza we ain't haz on da menu? Or jus wanna tell us our basil lookz extra green today? Send us a meow! Owr team of purrfessional pizzaiolo kittehz iz always reddy 2 help — after quick nap, of course.",
    "contact.hours.label": "OURZ",
    "contact.hours.value": "Open 24/7. Napz in between.",
    "contact.location.label": "WHEER WE IZ",
    "contact.location.value": "We deliver — anywherz in town!",
    "contact.response.label": "RESPONSEZ TIEM",
    "contact.response.value": "Aftr we finish chasin teh laser pointr. Usually under 24h.",
    "form.title": "Send uz a <span class=\"accent\">Meowssage</span>",
    "form.name.label": "URZ NAEM",
    "form.name.placeholder": "McKitty",
    "form.email.label": "URZ EMAIL",
    "form.email.placeholder": "meow@gmeow.com",
    "form.subject.label": "REASON",
    "form.subject.custom": "Custom pizzaz request",
    "form.subject.question": "General kwestshun",
    "form.subject.feedback": "Feedbackz / suggestion",
    "form.subject.other": "Sumthing else",
    "form.message.label": "URZ MEOWSSAGE",
    "form.message.placeholder": "Id like a pizza wif xtra cheez an a sprinkle of catnip...",
    "form.newsletter": "Plz send me pizza updatez an kitty newz!",
    "form.submit": "SEND MEOW 🐾",


    // Menu page
    "menu.hero.eyebrow": "~ teh nom-nom selection ~",
    "menu.hero.title": "Our menuz",
    "menu.hero.subtitle": "Evry pizza handmade wif ♥, kneeded by lil kitteh paws (don't ask). Pick ur favoritest!",
    "menu.filter.all": "ALL DA PIZZAZ",
    "menu.filter.classic": "KLASSIKS",
    "menu.filter.spicy": "SPICY",
    "menu.filter.veggie": "VEGGIE",
    "menu.filter.new": "NEW STUFF",
    "menu.cta.title": "Hungerz yet?",
    "menu.cta.subtitle": "Pick ur fav pizza an we bring it 2 ur doorz — fast, hot, an reddy 4 nomming.",
    "menu.cta.order": "ORDER DELIVERIE →",
    "menu.cta.questions": "Haz questions or wantz a custom pizza? Visit our",
    "menu.cta.contact": "meow us page",
    "menu.cta.questions2": ". (Pizzaz only — no sushiz here.)",
    "menu.seemore.text": "Lookin 4 owr Kitty Originals, sweet pizzaz an more?",
    "menu.seemore.btn": "SEE ALL DA PIZZAZ →",

    // Tags
    "tag.classic": "CLASSIC",
    "tag.spicy": "SPICY",
    "tag.veggie": "VEGGIE",
    "tag.new": "NEW",

    // About page
    "about.hero.eyebrow": "~ owr story ~",
    "about.hero.title": "Meet teh kittehs",
    "about.hero.subtitle": "How a tiny calico cat wif a chef hat ended up servin teh bestest pizza in towns.",
    "about.story.1.title": "It started in a smol kitchen",
    "about.story.1.text": "In 2025, a tiny calico kitten name'd Kitty wander'd into an old wood-fired oven in a kwiet neighborhood. He didnt no how he got dere. He didnt speak a single wurd of italian. But he haz one ting: an unshakable convishun dat pizza shud make peeplez happiez.",
    "about.story.2.title": "Teh first margherita",
    "about.story.2.text": "His first try wuz a disaster. Too much basil, not enuf cheez, an teh dough wuz, franklee, sad. But Kitty didnt giv up. She praktiz'd evry day, watching nonnas thru pizzeria windows across teh city, lernin by watchin, sniffin, an occasionally tasting (a lil).",
    "about.story.3.title": "Teh kitty crew growz",
    "about.story.3.text": "Wurd spred fast. Other cats wif cooking dreemz show'd up at teh door of teh tiny kitchen. Soon dere wer five: Kitty at teh wood oven, two prep cats handlin saucez an toppingz, one deliveriez cat name'd Michi wif extraordinary endurans, an one supervisor cat whoz only job wuz 2 nap on teh register an ensur quality.",
    "about.story.4.title": "Wat we believ",
    "about.story.4.text": "Pizza iz a smol, ordinary mirakle. Hot dough, melted cheez, teh smel of basil dat fillz a room. We believ in slow ingredients, fast service, an dat evryone deservz a slise of happiez. We iz a Kitty's projekt, part of a smol universe of weird, lovingly built tings made by humans (an at leest one cat).",
    "about.values.title": "Wat we kare about",
    "about.values.1.title": "Quality b4 quantity",
    "about.values.1.desc": "We rather serv 50 grate pizzas than 500 meh ones.",
    "about.values.2.title": "Happy peeplez",
    "about.values.2.desc": "If u dont leav smilin, we faild at owr job.",
    "about.values.3.title": "Honest prices",
    "about.values.3.desc": "No hidden feez, no trickz. Da price u see iz da price u pay.",
    "about.values.4.title": "Made wif luv",
    "about.values.4.desc": "Literally. Evry pizza approv'd by at leest one purrin kitty.",
    "about.portrait.caption": "Kitty 🐱",
    "about.team.eyebrow": "~ meet teh kitty crew ~",
    "about.team.title": "Teh team behind teh pizzaz",
    "about.team.subtitle": "Five kittehs. Five jobz. One mission: feed evryone.",
    "about.team.1.role": "PIZZAIOLO · HEAD CHEF",
    "about.team.1.name": "Kitty",
    "about.team.1.bio": "Teh one whoz started it all. Hand-stretchez evry base, watchez evry fire.",
    "about.team.2.role": "SOUS CHEF · PREP COOK",
    "about.team.2.name": "Michiel Corleone",
    "about.team.2.bio": "Sauce-maker, dough-kneader, topping-arranger. Chops herbz wif surgical precishun.",
    "about.team.3.role": "SERVER · FRONT OF HOWZ",
    "about.team.3.name": "Biscuit",
    "about.team.3.bio": "Teh friendly face. Rememberz evry regular. Carriez plates wif teh grace of a tiny gentleman.",
    "about.team.4.role": "DELIVERIEZ DRIVER",
    "about.team.4.name": "Rocket",
    "about.team.4.bio": "Never late. Never lost. Bringz pizzaz across teh city at impossible speedz. Livez 4 teh open road.",
    "about.team.5.role": "CASHIER · MANAGER",
    "about.team.5.name": "Nina",
    "about.team.5.bio": "Runz teh register wif an eye on evry order. Knowz teh menu by hart. Will judge ur card silently.",
    "about.team.note": "🐾 Picturez coming soonz — deez placeholderz will be replaced by teh real kitty portraitz."
  },
};

// Get user's preferred language from localStorage or default to English
function getCurrentLang() {
  return localStorage.getItem('kittys_lang') || 'en';
}

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  localStorage.setItem('kittys_lang', lang);
  applyTranslations(lang);
  // Update flag display
  document.querySelectorAll('[data-lang-current]').forEach(el => {
    el.textContent = LANG_LABELS[lang] || lang.toUpperCase();
  });
  // Update html lang attribute
  document.documentElement.lang = lang === 'lolcat' ? 'en' : lang;
}

const LANG_LABELS = {
  en: 'EN',
  es: 'ES',
  lolcat: 'LOL',
};

const LANG_FULL_NAMES = {
  en: 'English',
  es: 'Español',
  lolcat: 'LOLcat',
};

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });
  // data-i18n-html: usa innerHTML (permite <span> dentro)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });
  // data-i18n-attr "placeholder:key" o "alt:key" etc.
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const config = el.getAttribute('data-i18n-attr').split(':');
    if (config.length === 2) {
      const [attr, key] = config;
      if (dict[key] !== undefined) {
        el.setAttribute(attr, dict[key]);
      }
    }
  });
}

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  const lang = getCurrentLang();
  applyTranslations(lang);
  document.querySelectorAll('[data-lang-current]').forEach(el => {
    el.textContent = LANG_LABELS[lang] || lang.toUpperCase();
  });
  document.documentElement.lang = lang === 'lolcat' ? 'en' : lang;

  // Setup language dropdown
  document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const dropdown = btn.closest('.lang-switcher').querySelector('.lang-menu');
      dropdown.classList.toggle('open');
    });
  });

  document.querySelectorAll('[data-lang-set]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang-set');
      setLang(lang);
      btn.closest('.lang-menu').classList.remove('open');
    });
  });

  // Close lang dropdown when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.lang-menu.open').forEach(m => m.classList.remove('open'));
  });
});
