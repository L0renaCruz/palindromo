import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css';
document.addEventListener("DOMContentLoaded", () => {

  const btnEvaluar = document.getElementById("btn_evaluar");
  const palabraInput = document.getElementById("palabra");
  const salida = document.getElementById("contenido_palindromo");
  const invertirPalabra = (palabra) => {
    let invertida = "";
    for (let i = palabra.length - 1; i >= 0; i--) {
      invertida += palabra[i];
    }
    return invertida;
  };
  const evaluarPalindromo = (palabra) => {
    if (palabra === invertirPalabra(palabra)) {
      alert("✅ Es un palíndromo");
      salida.value = "Sí";
      salida.classList.remove("text-danger");
      salida.classList.add("text-success");
    } else {
      alert("❌ No es un palíndromo, intenta de nuevo");
      salida.value = "No";
      salida.classList.remove("text-success");
      salida.classList.add("text-danger");
    }
  };
  btnEvaluar.addEventListener("click", () => {
    const palabra = palabraInput.value.toLowerCase().replace(/\s+/g, '');

    if (palabra === "") {
      alert("Debes ingresar una palabra o frase.");
      return;
    }

    if (/\d/.test(palabra)) {
      alert("No debes ingresar números.");
      return;
    }

    evaluarPalindromo(palabra);
  });
});
