async function informativa() {
  const root = document.getElementById("root");
  root.innerHTML = "<p>Cargando información...</p>";

  try {
    // 🔹 Traemos los personajes desde tu API
    const response = await fetch("https://hp-api.onrender.com/api/characters");
    const data = await response.json();

    // 🔹 Filtramos personajes con casa (para mostrar estadísticas)
    const conCasa = data.filter(p => p.house);

    // 🔹 Calculamos cuántos hay por casa
    const casas = ["Gryffindor", "Slytherin", "Hufflepuff", "Ravenclaw"];
    const conteo = {};

    casas.forEach(casa => {
      conteo[casa] = conCasa.filter(p => p.house === casa).length;
    });

    // 🔹 Mostramos resultados
    root.innerHTML = `
      <h2 class="titulo-informativa">🏰 Información sobre el mundo mágico</h2>
      <p>Basado en los datos actuales de la API de Harry Potter:</p>

      <div class="info-casas">
        ${casas.map(c => `
          <div class="casa-card ${c.toLowerCase()}">
            <h3>${c}</h3>
            <p>Personajes registrados: <strong>${conteo[c]}</strong></p>
          </div>
        `).join("")}
      </div>
    `;
  } catch (error) {
    root.innerHTML = "<p>Error al cargar la información 🧙‍♂️</p>";
    console.error("Error al obtener datos de la API:", error);
  }
}

