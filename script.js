document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;

  alert("Gracias " + nombre + ", te contactaremos 🚀");
});