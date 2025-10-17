function Favoritos() {
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  if (favoritos.length === 0) {
    document.getElementById("root").innerHTML = `
      <div class="mensaje-vacio">
        <p>No hay personajes favoritos todavía.</p>
      </div>`;
    return;
  }

  // Crear el contenedor donde irán los favoritos
  const contenedor = document.createElement("section");
  contenedor.classList.add("c-lista");

  let htmlFavoritos = "";

  favoritos.forEach(fav => {
    htmlFavoritos += `
      <div class="c-unpoke c-mios-pokemon" onclick="Detalle('${fav.id}')">
        <img src="${fav.image || 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg'}" 
             width="auto" height="100" 
             alt="${fav.name}">
        <p>${fav.name}</p>
      </div>`;
  });

  contenedor.innerHTML = htmlFavoritos;

  // Limpiar y mostrar en pantalla
  document.getElementById("root").innerHTML = "";
  document.getElementById("root").appendChild(contenedor);
}

