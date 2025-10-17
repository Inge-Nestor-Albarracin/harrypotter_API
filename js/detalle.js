var esFavorito = false;

// 🔹 Función para agregar o quitar un personaje de favoritos
function toggleFavorito(paramid, paramname, paramimagen) {
    // Leer favoritos actuales desde localStorage
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    let existe = false;

    // Verificar si ya está guardado
    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i].id === paramid) {
            existe = true;
            break;
        }
    }

    if (existe) {
        favoritos = favoritos.filter(p => p.id !== paramid);
        esFavorito = false;
    } else {
        // Si no está, agregarlo
        favoritos.push({
            id: paramid,
            name: paramname,
            image: paramimagen
        });
        esFavorito = true;
    }

    // Guardar el array actualizado en localStorage
    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    // Actualizar el icono en pantalla (si existe el botón)
    const boton = document.querySelector(`#corazon-${paramid}`);
    if (boton) boton.textContent = esFavorito ? "❤️" : "🤍";
}

// 🔹 Función para mostrar el detalle de un personaje
async function Detalle(parametro) {
    const root = document.getElementById("root");
    root.innerHTML = "";

    // Obtener los datos del personaje por ID
    const res = await fetch(`https://api.potterdb.com/v1/characters/${parametro}`);
    const data = await res.json();
    const personaje = data.data.attributes;

    // Revisar si este personaje ya está en favoritos
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    esFavorito = favoritos.some(p => p.id === parametro);

    // Datos principales
    const nombre = personaje.name;
    const imagen = personaje.image || "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";
    const casa = personaje.house || "Desconocida";
    const especie = personaje.species || "No especificada";
    const genero = personaje.gender || "No especificado";
    const fechaNacimiento = personaje.dateOfBirth || "Desconocida";
    const patronus = personaje.patronus || "No tiene";

    // HTML del detalle
    const detalle = `
      <section class="c-detalle">
        <img src="${imagen}" 
             alt="${nombre}" height="160" width="auto">
        <h2>${nombre}</h2>
        <p><b>Casa:</b> ${casa}</p>
        <p><b>Especie:</b> ${especie}</p>
        <p><b>Género:</b> ${genero}</p>
        <p><b>Fecha de nacimiento:</b> ${fechaNacimiento}</p>
        <p><b>Patronus:</b> ${patronus}</p>

        <button onClick="toggleFavorito('${parametro}', '${nombre}', '${imagen}')">
          <span id="corazon-${parametro}">${esFavorito ? '❤️' : '🤍'}</span> Favorito
        </button>

        <br><br>
        <button onClick="Home()">⬅️ Volver</button>
      </section>
    `;

    root.innerHTML = detalle;
}
