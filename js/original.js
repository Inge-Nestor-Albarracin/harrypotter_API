// Guardar IDs de personajes “capturados” en localStorage (lo dejo por si se usa en otro lado, pero no lo usaremos aquí)
var misPersonajes = JSON.parse(localStorage.getItem("misPersonajes")) || [];

// 🔹 Generar 4 personajes aleatorios
function Aleatorios() {
    document.getElementById("nuevos").innerHTML = "";
    console.log("----------------------------------");
    
    let personajesAleatorios = "";
    
    for (let i = 0; i < 4; i++) {
        let num = Math.floor(Math.random() * personajes.length);
        let personaje = personajes[num].attributes;
        
        personajesAleatorios += `
            <div class="c-lista-personaje c-un_aleatorio">
                <img src="${personaje.image}" alt="${personaje.name}" width="60" height="60" loading="lazy">
                <p>${personaje.name}</p>
                <p>${personaje.house || "Desconocida"}</p>
            </div>
        `;
    }
    
    document.getElementById("nuevos").innerHTML += personajesAleatorios;
}

// 🔹 Mostrar el botón y el contenedor para los personajes
function Capturados() {
    const root = document.getElementById("root");
    root.innerHTML = "";  // Limpiar el contenido existente
    
    // Crear el botón
    const boton = document.createElement("button");
    boton.textContent = "Magosuerte";  // Texto del botón como solicitaste
    boton.addEventListener("click", () => {
        Aleatorios();  // Llamar a Aleatorios() cuando se haga clic
    });
    
    // Crear el contenedor para los personajes aleatorios
    const capturaAleatoria = document.createElement("section");
    capturaAleatoria.classList.add("c-lista");
    capturaAleatoria.id = "nuevos";  // ID para que Aleatorios() pueda actualizarlo
    
    // Agregar el botón y el contenedor al root
    root.appendChild(boton);  // Primero el botón
    root.appendChild(capturaAleatoria);  // Luego el contenedor
}

