const menuData = [
  {
    category: "Kebab",
    items: [
      ["01", "Kebab normal", "Pan de pita, ternera o pollo, ensalada y salsas", "5.00€"],
      ["02", "Kebab crujiente", "Pan de pita, tiras de pollo, ensalada y salsas", "5.00€"],
      ["03", "Kebab con patatas dentro o arroz", "Pan de pita, ternera o pollo, ensalada y salsas", "6.00€"],
      ["04", "Kebab vegetal", "Pan de pita, lechuga, tomate, cebolla, maiz y salsas", "5.00€"],
      ["05", "Kebab falafel", "Pan de pita, falafel, lechuga, tomate, cebolla, maiz y salsas", "5.00€"],
    ],
  },
  {
    category: "Durum",
    items: [
      ["06", "Durum normal", "Pan enrollado, ternera o pollo, ensalada y salsas", "6.00€"],
      ["07", "Durum crujiente", "Pan enrollado, tiras de pollo, ensalada y salsas", "6.00€"],
      ["08", "Durum con patatas dentro o arroz", "Pan enrollado, ternera o pollo, ensalada y salsas", "7.00€"],
      ["09", "Durum vegetal", "Pan enrollado, lechuga, tomate, cebolla, maiz y salsas", "6.00€"],
      ["10", "Durum falafel", "Pan enrollado, falafel, lechuga, tomate, cebolla, maiz y salsas", "6.00€"],
      ["11", "Durum gratinado", "Pan enrollado, ternera o pollo, ensalada y salsas", "7.00€"],
    ],
  },
  {
    category: "Platos",
    items: [
      ["12", "Plato con ensalada", "", "7.00€"],
      ["13", "Plato con patatas o arroz", "", "8.50€"],
      ["16", "Plato especial", "Falafel, arroz, patatas y queso", "9.00€"],
      ["17", "Plato para dos personas", "Patatas, arroz, queso y falafel", "15.00€"],
      ["18", "Super plato gratinado", "", "9.95€"],
    ],
  },
  {
    category: "Postres",
    items: [
      ["19", "Tequeños con queso", "6 unidades", "8.00€"],
      ["20", "Tequeños con chocolate", "6 unidades", "8.00€"],
      ["21", "Baklava", "1 unidad", "1.50€"],
    ],
  },
  {
    category: "Box kebab",
    items: [
      ["22", "Box normal", "", "5.50€"],
      ["23", "Box normal + bebida", "", "7.00€"],
      ["24", "Box salchipapa", "", "5.00€"],
      ["25", "Box salchipapa + bebida", "", "6.50€"],
    ],
  },
  {
    category: "Pizza turca",
    items: [
      ["26", "Pizza turca", "Pizza enrollada, ternera o pollo, tomate, pimiento, especias y ensalada", "7.00€"],
      ["27", "Lahmacun vegetal", "Pizza enrollada, tomate, pimiento, especias y ensalada", "6.50€"],
    ],
  },
  {
    category: "Hamburguesas",
    items: [["28", "Pollo", "", "5.00€"]],
  },
  {
    category: "Ensaladas",
    items: [
      ["", "Ensalada mixta", "Lechuga, cebolla, tomate, aceitunas y maiz", "6.00€"],
      ["", "The Best ensalada", "Lechuga, cebolla, tomate, queso, atun, maiz y aceitunas", "7.00€"],
      ["", "Ensalada de la casa", "Pollo o ternera", "8.00€"],
    ],
  },
  {
    category: "Menus",
    items: [
      ["51", "Menu durum", "Patatas + bebida", "9.50€"],
      ["52", "Durum gratinado", "Patatas + bebida", "10.50€"],
      ["53", "Durum burrito", "Patatas + bebida", "9.50€"],
      ["54", "Menu kebab", "Patatas + bebida", "8.50€"],
      ["55", "Menu plato", "Bebida", "10.00€"],
      ["56", "Plato especial", "Bebida", "10.50€"],
      ["57", "Menu salchipapa", "Bebida", "7.50€"],
      ["58", "Menu hot dog", "Patatas + bebida", "7.50€"],
      ["59", "Super gratinado", "Sin bebida 9.95€ / con bebida 11.95€", "11.95€"],
      ["60", "Hamburguesa", "Patatas + bebida", "8.50€"],
      ["61", "Plato de la casa", "2 personas", "18.00€"],
      ["62", "Lahmacum", "Patatas + bebida", "10.00€"],
      ["63", "Menu nachos con carne", "Bebida", "10.50€"],
    ],
  },
  {
    category: "Raciones",
    items: [
      ["63", "Fingers", "6 unidades + patatas", "6.00€"],
      ["64", "Alitas", "6 unidades + patatas", "6.00€"],
      ["65", "Nuggets", "6 unidades + patatas", "6.00€"],
      ["66", "Falafel", "6 unidades + ensalada", "6.00€"],
      ["67", "Jalapeños", "6 unidades", "6.00€"],
      ["68", "Popcorn", "", "4.50€"],
      ["69", "Palitos mozzarella", "6 unidades", "6.00€"],
      ["70", "Croquetas pollo", "6 unidades", "6.00€"],
      ["71", "Aros cebolla", "8 unidades", "4.50€"],
      ["72", "Patatas deluxe", "", "5.00€"],
      ["73", "Racion de carne", "", "8.00€"],
      ["74", "Patatas bravas", "", "5.00€"],
      ["75", "Patatas grande", "", "5.00€"],
      ["76", "Patatas normal", "", "3.00€"],
      ["79", "Salchipapa", "", "6.00€"],
      ["80", "Patatas gratinadas", "", "7.00€"],
      ["81", "Arroz blanco grande", "", "5.00€"],
      ["82", "Arroz blanco pequeño", "", "3.00€"],
    ],
  },
  {
    category: "Pollo frito",
    items: [
      ["", "3 unds pollo", "Patatas + refresco", "8.50€"],
      ["", "6 unds pollo", "Patatas + 2 refresco", "14.50€"],
      ["", "9 unds pollo", "Patatas + 2 refresco", "18.50€"],
      ["", "12 unds pollo", "Patatas + 1L refresco", "22.50€"],
      ["", "16 unds pollo", "Patatas + 1L refresco", "28.00€"],
    ],
  },
  {
    category: "Pizzas",
    items: [
      ["53", "Margarita", "Queso gouda", "8.95€ / 13.95€"],
      ["56", "Toscana", "Salami, jamon de pavo y champiñones", "10.95€ / 15.95€"],
      ["57", "Mozzarella", "Tomate, olivas y mozzarella", "9.95€ / 14.95€"],
      ["59", "Carbonara", "Jamon pavo, champiñones y nata", "9.95€ / 15.95€"],
      ["61", "Hawai", "Jamon de pavo y piña", "10.95€ / 15.95€"],
      ["62", "Quatro quesos", "Gorgonzola, mozzarella, gouda y grana padano", "10.95€ / 15.95€"],
      ["63", "Tono", "Atun y cebolla", "10.95€ / 15.95€"],
      ["64", "Pizza kebab", "Carne kebab y salsas", "10.95€ / 15.95€"],
      ["65", "Diabolo", "Mortadela, peperoni picante, mozzarella y olivas", "10.95€ / 15.95€"],
      ["66", "Jamon", "Queso y jamon de pavo", "9.95€ / 14.95€"],
      ["69", "Barbacoa", "Carne picada, pimenton, cebolla crujiente y salsa barbacoa", "12.95€ / 17.95€"],
      ["70", "Pizzapoint", "Bacon, jamon de pavo, salami, champiñones y pimenton", "12.95€ / 17.95€"],
      ["71", "Bacon", "Bacon, champiñones y cebolla", "11.95€ / 15.95€"],
      ["72", "Mafiosi", "Salami, peperoni picante, atun y cebolla", "12.95€ / 17.95€"],
      ["73", "Mitad y mitad", "", "12.95€ / 17.95€"],
      ["75", "Al gusto", "4 ingredientes a elegir", "13.95€ / 17.95€"],
      ["77", "F40", "Carne kebab, jamon de pavo y salsas", "12.95€ / 16.95€"],
    ],
  },
  {
    category: "Bebidas",
    items: [
      ["", "Refresco lata", "", "2.00€"],
      ["", "Agua", "", "2.00€"],
    ],
  },
];

const menuGrid = document.querySelector("#menuGrid");
const comboWall = document.querySelector("#comboWall");
const searchInput = document.querySelector("#searchInput");
const tabs = document.querySelectorAll(".tab");
let activeFilter = "all";

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function formatItem(item) {
  const [number, name, description, price] = item;
  const numberLabel = number ? `${number}. ` : "";
  return `
    <article class="menu-item">
      <div>
        <strong>${numberLabel}${name}</strong>
        ${description ? `<p>${description}</p>` : ""}
      </div>
      <span class="price">${price}</span>
    </article>
  `;
}

function renderMenu() {
  const query = normalize(searchInput.value.trim());
  const sections = menuData
    .filter((section) => activeFilter === "all" || section.category === activeFilter)
    .map((section) => {
      const items = section.items.filter((item) => {
        const haystack = normalize([section.category, ...item].join(" "));
        return haystack.includes(query);
      });

      if (!items.length) return "";

      return `
        <section class="menu-section">
          <header>
            <h3>${section.category}</h3>
            <span>${items.length}</span>
          </header>
          <div class="item-list">${items.map(formatItem).join("")}</div>
        </section>
      `;
    })
    .join("");

  menuGrid.innerHTML = sections || `<div class="empty">No hay platos para esa busqueda.</div>`;
}

function renderCombos() {
  const combos = menuData.find((section) => section.category === "Menus").items;
  comboWall.innerHTML = combos
    .map(([number, name, description, price]) => {
      return `
        <article class="combo-card">
          <span class="number">${number}</span>
          <h3>${name}</h3>
          <p>${description}</p>
          <span class="price">${price}</span>
        </article>
      `;
    })
    .join("");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

renderMenu();
renderCombos();
