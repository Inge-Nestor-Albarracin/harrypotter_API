function Home() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  // 🔹 Crear input del buscador
  const buscador = document.createElement("input");
  buscador.classList.add("c-buscador");
  buscador.type = "text";
  buscador.placeholder = "Buscar personaje...";

  // 🔹 Contenedor para los filtros de casa
  const casas = ["All", "Gryffindor", "Slytherin", "Hufflepuff", "Ravenclaw", "Unknown"];
  const contenedorFiltro = document.createElement("div");
  contenedorFiltro.classList.add("casas-container");

  casas.forEach(casa => {
    const btn = document.createElement("button");
    btn.textContent = casa;
    btn.classList.add("btn-casa");
    btn.addEventListener("click", async () => {
      document.getElementById("la-lista").innerHTML = `<p>Cargando ${casa}...</p>`;
      personajes = await conexionLista(casa === "Unknown" ? "" : casa);
      mostrarLista(personajes);
    });
    contenedorFiltro.appendChild(btn);
  });

  // 🔹 Contenedor de la lista
  const contenedorLista = document.createElement("div");
  contenedorLista.id = "la-lista";
  contenedorLista.classList.add("lista-container");

  // 🔹 Agregar todo al root
  root.appendChild(buscador);
  root.appendChild(contenedorFiltro);
  root.appendChild(contenedorLista);

  // 🔹 Mostrar lista inicial si ya cargaron los personajes
  if (personajes.length > 0) {
    mostrarLista(personajes);
  } else {
    contenedorLista.innerHTML = "<p>Cargando personajes...</p>";
  }

  // 🔹 Función para mostrar los personajes
  function mostrarLista(lista) {
    const contenedor = document.getElementById("la-lista");
    contenedor.innerHTML = "";

    lista.forEach(p => {
      const personaje = p.attributes;
      if (!personaje.image) return; // omitir personajes sin imagen

      const card = document.createElement("div");
      card.classList.add("c-personaje");

      card.innerHTML = `
        <img src="${personaje.image}" alt="${personaje.name}" width="100" height="100">
        <p>${personaje.name}</p>
        <button onClick="Detalle('${p.id}')">Ver más</button>
      `;

      contenedor.appendChild(card);
    });
  }

  // 🔹 FILTRO DE BÚSQUEDA
  buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const filtrados = personajes.filter(p =>
      p.attributes.name.toLowerCase().includes(texto)
    );

    mostrarLista(filtrados);
  });
}



