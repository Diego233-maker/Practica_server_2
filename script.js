const form = document.getElementById("FormAlumno");
const lista = document.getElementById("ListaAlumnos");

// Función para obtener alumnos desde la API
async function obtenerAlumnos() {
  const respuesta = await fetch("/api/alumnos");
  const alumnos = await respuesta.json();

  lista.innerHTML = "";

  alumnos.forEach(alumno => {
    const li = document.createElement("li");
    li.textContent = `${alumno.nombre}`;
    lista.appendChild(li);
});
}

// Función para enviar un nuevo alumno a la API
form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;


  const nuevoAlumno = {
    nombre: nombre,
  };

  await fetch("/api/alumnos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(nuevoAlumno)
  });

  form.reset();
  obtenerAlumnos();
});

// Cargar alumnos al abrir la página
obtenerAlumnos();
