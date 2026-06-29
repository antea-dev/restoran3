const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const languageButtons = document.querySelectorAll("[data-lang]");

const translations = {
  hr: {
    metaTitle: "Rastura - Predlozak web stranice za restoran",
    metaDescription: "Odvazan predlozak prodajne web stranice za restoran, namijenjen hrvatskim kupcima.",
    "nav.home": "Pocetna",
    "nav.about": "O nama",
    "nav.menu": "Meni",
    "nav.contact": "Kontakt",
    "nav.drinks": "Pica",
    "cta.book": "Rezerviraj stol",
    "hero.eyebrow": "// Predlozak za restoran //",
    "hero.subtitle": "Gdje se okus susrece s elegancijom",
    "rating.label": "4.9/5 Ocjena",
    "menu.eyebrow": "// Nas meni //",
    "menu.title": "Otkrijte meni i uzivajte u okusu",
    "menu.cta": "Pogledaj cijeli meni",
    "tabs.breakfast": "Dorucak",
    "tabs.lunch": "Rucak",
    "tabs.dinner": "Vecera",
    "feature.label": "Izbor chefa",
    "feature.sub": "Svjeze svaki dan",
    "meal.breakfast": "Dorucak",
    "meal.lunch": "Rucak",
    "meal.dinner": "Vecera",
    "dish.b1.title": "Zlatni Pancake Stack",
    "dish.b1.desc": "Tople palacinke s maslacem i domacim medom",
    "dish.b2.title": "Coko Drizzle Stack",
    "dish.b2.desc": "Mekane palacinke prelivene cokoladnim umakom",
    "dish.b3.title": "Vanilija palacinke",
    "dish.b3.desc": "Njezne palacinke s vanilijom i laganom kremom",
    "dish.b4.title": "Jutro s javorom",
    "dish.b4.desc": "Klasicne palacinke s bogatim javorovim sirupom",
    "dish.l1.title": "Losos u zacinskoj korici",
    "dish.l1.desc": "Peceni losos sa svjezim zacinima i limunom",
    "dish.l2.title": "Grill veggie wrap",
    "dish.l2.desc": "Povrce s grilla zamotano u topli flatbread",
    "dish.l3.title": "Pasta s plodovima mora",
    "dish.l3.desc": "Linguine sa skampima i bijelim vinskim umakom",
    "dish.l4.title": "Wagyu beef burger",
    "dish.l4.desc": "Premium wagyu, cheddar i truffle mayo",
    "dish.d1.title": "Lobster Thermidor",
    "dish.d1.desc": "Zapeceni jastog u kremastom umaku od senfa",
    "dish.d2.title": "Cloud-soft palacinke",
    "dish.d2.desc": "Lagane palacinke s finim sirupom",
    "dish.d3.title": "Grill veggie wrap",
    "dish.d3.desc": "Povrce s grilla zamotano u topli flatbread",
    "dish.d4.title": "Berry bliss palacinke",
    "dish.d4.desc": "Mekane palacinke sa svjezim bobicama i sirupom",
    "dishes.title": "Otkrijte prepoznatljiva jela za pamcenje",
    "dishes.one": "Vatreni tacosi",
    "dishes.two": "Sezonski tasting",
    "dishes.three": "Svjeza priprema",
    "about.eyebrow": "// O nama //",
    "about.title": "Inspirirani okusom, vodeni izvrsnoscu",
    "about.sub": "Nasa prica i cilj",
    "about.copy": "Nastali iz ljubavi prema dobroj hrani i toplom gostoprimstvu, stvaramo svjeze okuse i iskustva zbog kojih se gosti rado vracaju. Cilj nam je nuditi kvalitetna jela, dosljedan standard i ugodan prostor za svaki susret.",
    "hours.title": "Radno vrijeme",
    "day.sun": "Nedjelja",
    "day.mon": "Ponedjeljak",
    "day.tue": "Utorak",
    "day.wed": "Srijeda",
    "day.thu": "Cetvrtak",
    "day.fri": "Petak",
    "day.sat": "Subota",
    "drinks.eyebrow": "// Nasa pica //",
    "drinks.title": "Signature pica",
    "drinks.cta": "Pogledaj meni",
    "drink.one": "Smoked Old Fashion",
    "drink.two": "Elegantni koktel",
    "drink.three": "Kucni aperitiv",
    "drink.four": "Ledena kava i mineralna",
    "drink.five": "Zeleni mojito",
    "drink.six": "Tropski paradise",
    "testimonials.eyebrow": "// Recenzije gostiju //",
    "testimonials.title": "Otkrijte umjetnost okusa",
    "review.one": "\"Jedna od najboljih vecera u gradu. Sve je bilo svjeze, toplo i posluzena s puno paznje.\"",
    "review.two": "\"Prostor je uredan, hrana odlicna, a osoblje brzo i ljubazno. Rado se vracamo.\"",
    "review.three": "\"Moderan restoran s domacom atmosferom. Idealan za obiteljsku veceru ili poslovni rucak.\"",
    "reservation.eyebrow": "// Rezervacija //",
    "reservation.title": "Osigurajte stol za obrok koji se pamti",
    "form.guests": "Gosti",
    "form.guests.one": "Jedan do pet",
    "form.guests.two": "Pet do deset",
    "form.guests.three": "Deset do petnaest",
    "form.date": "Datum",
    "form.time": "Vrijeme",
    "form.name": "Ime",
    "form.name.placeholder": "Vase ime",
    "form.sent": "Upit je zaprimljen"
  },
  en: {
    metaTitle: "Rastura - Restaurant Website Template",
    metaDescription: "A bold restaurant sales page template with Croatian-first content and English language support.",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.menu": "Menu",
    "nav.contact": "Contact",
    "nav.drinks": "Drinks",
    "cta.book": "Book a reservation",
    "hero.eyebrow": "// Restaurant Template //",
    "hero.subtitle": "Where taste meets elegance",
    "rating.label": "4.9/5 Rating",
    "menu.eyebrow": "// Our Menu //",
    "menu.title": "Discover the menu enjoy taste food",
    "menu.cta": "Explore our all menu",
    "tabs.breakfast": "Breakfast items",
    "tabs.lunch": "Lunch items",
    "tabs.dinner": "Dinner items",
    "feature.label": "Chef selection",
    "feature.sub": "Fresh every day",
    "meal.breakfast": "Breakfast",
    "meal.lunch": "Lunch",
    "meal.dinner": "Dinner",
    "dish.b1.title": "Golden Stack Delight",
    "dish.b1.desc": "Warm pancakes layered with butter and honey",
    "dish.b2.title": "Choco Drizzle Stack",
    "dish.b2.desc": "Fluffy pancakes finished with chocolate sauce",
    "dish.b3.title": "Vanilla Pancakes",
    "dish.b3.desc": "Delicate vanilla-flavored pancakes with cream",
    "dish.b4.title": "Classic Maple Morning",
    "dish.b4.desc": "Traditional pancakes served with rich maple syrup",
    "dish.l1.title": "Herb-Crusted Salmon",
    "dish.l1.desc": "Seared salmon with herb crust and lemon",
    "dish.l2.title": "Grilled Veggie Wrap",
    "dish.l2.desc": "Roasted veggies wrapped in warm flatbread",
    "dish.l3.title": "Seafood Pasta",
    "dish.l3.desc": "Linguine with shrimp and white wine sauce",
    "dish.l4.title": "Wagyu Beef Burger",
    "dish.l4.desc": "Premium wagyu beef with cheddar truffle mayo",
    "dish.d1.title": "Lobster Thermidor",
    "dish.d1.desc": "Baked lobster in creamy mustard sauce",
    "dish.d2.title": "Cloud-Soft Pancakes",
    "dish.d2.desc": "Light and fluffy pancakes drizzled with pure syrup",
    "dish.d3.title": "Grilled Veggie Wrap",
    "dish.d3.desc": "Roasted veggies wrapped in warm flatbread",
    "dish.d4.title": "Berry Bliss Pancakes",
    "dish.d4.desc": "Soft pancakes topped with fresh berries and syrup",
    "dishes.title": "Discover signature dishes forever",
    "dishes.one": "Fire tacos",
    "dishes.two": "Seasonal tasting",
    "dishes.three": "Fresh craft",
    "about.eyebrow": "// About Us //",
    "about.title": "Inspired by flavour driven by excellence",
    "about.sub": "Our history & goals",
    "about.copy": "Founded with a passion for great food and warm hospitality, our restaurant is dedicated to delivering fresh flavors and memorable dining experiences. Our goal is to serve quality meals, maintain high standards, and create a welcoming place guests love to return to.",
    "hours.title": "Opening hours",
    "day.sun": "Sunday",
    "day.mon": "Monday",
    "day.tue": "Tuesday",
    "day.wed": "Wednesday",
    "day.thu": "Thursday",
    "day.fri": "Friday",
    "day.sat": "Saturday",
    "drinks.eyebrow": "// Our Drinks //",
    "drinks.title": "Signature drinks",
    "drinks.cta": "Explore our menu",
    "drink.one": "Smoked Old Fashion",
    "drink.two": "Elegant Cocktail",
    "drink.three": "House Aperitif",
    "drink.four": "Iced Coffee & Sparkling Water",
    "drink.five": "Green Mojito",
    "drink.six": "Tropical Paradise",
    "testimonials.eyebrow": "// Our Testimonials //",
    "testimonials.title": "Discover the art of taste",
    "review.one": "\"I had one of the best dinners in town. Everything was fresh, warm and served with real care.\"",
    "review.two": "\"The space is clean, the food is excellent and the team is fast and kind. We keep coming back.\"",
    "review.three": "\"A modern restaurant with a local feeling. Perfect for a family dinner or business lunch.\"",
    "reservation.eyebrow": "// Reservation //",
    "reservation.title": "Secure your table for memorable meal",
    "form.guests": "Guest",
    "form.guests.one": "One To Five",
    "form.guests.two": "Five To Ten",
    "form.guests.three": "Ten To Fifteen",
    "form.date": "Date",
    "form.time": "Time",
    "form.name": "Name",
    "form.name.placeholder": "Your name",
    "form.sent": "Request received"
  }
};

const storage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      return false;
    }
    return true;
  }
};

let currentLanguage = storage.get("rastura-language") || "hr";

const applyLanguage = (language) => {
  const dictionary = translations[language] || translations.hr;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = dictionary.metaTitle;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", dictionary.metaDescription);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (dictionary[key]) element.setAttribute("placeholder", dictionary[key]);
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  storage.set("rastura-language", language);
};

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const tabs = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-panel]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === target);
    });
  });
});

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingForm.classList.add("is-sent");
    const buttonText = bookingForm.querySelector("button span");
    if (buttonText) buttonText.textContent = translations[currentLanguage]["form.sent"];
  });
}

applyLanguage(currentLanguage);
