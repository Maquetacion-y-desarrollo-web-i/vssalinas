const arte = document.querySelector(".kinetic-art");
const boton = document.querySelector(".art-control");

boton.addEventListener("click", () => {
  const activo = arte.classList.toggle("is-active");
  boton.setAttribute("aria-pressed", activo);
});