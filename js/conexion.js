let personajes = [];
let totalPersonajes = 100; // cantidad a mostrar

// 🔹 Conexión para obtener lista de personajes
async function conexionLista(filtroCasa) {
  // Si el filtro es "All", traer todos los personajes con imagen
  if (filtroCasa === "All") {
    const res = await fetch(`https://api.potterdb.com/v1/characters?page[size]=${totalPersonajes}`);
    const data = await res.json();

    // Filtramos solo los que tienen imagen
    const personajesConImagen = data.data.filter(p => p.attributes.image);
    return personajesConImagen;
  } else {
    // Filtrar por casa (ejemplo: Gryffindor, Slytherin, etc.)
    const res = await fetch(`https://api.potterdb.com/v1/characters?page[size]=${totalPersonajes}&filter[house_cont]=${filtroCasa}`);
    const data = await res.json();

    const personajesConImagen = data.data.filter(p => p.attributes.image);
    return personajesConImagen;
  }
}

// 🔹 Cargar todos los personajes al iniciar
async function General() {
  if (personajes.length === 0) {
    personajes = await conexionLista("All");
  }
  Home();
}

// 🔹 Filtrar por casa
async function FiltroConexion(laCasa) {
  document.getElementById("la-lista").innerHTML = "";
  personajes = await conexionLista(laCasa);
  mostrarLista(personajes);
}
