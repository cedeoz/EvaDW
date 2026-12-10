
const ayudas = document.querySelectorAll('[data-bs-toggle="tooltip"]');
for (const ayuda of ayudas) {
  new bootstrap.Tooltip(ayuda);
}

const avisos = document.querySelectorAll('[data-bs-toggle="popover"]');
for (const aviso of avisos) {
  new bootstrap.Popover(aviso);
}

//////////////////////////////////////////////////////////
const formulario = document.getElementById("consulta");
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    formulario.classList.add("was-validated");

    if (formulario.checkValidity()) {
      const confirmacion = new bootstrap.Modal(document.getElementById("confirmacion"));
      confirmacion.show();
    } else {
      formulario.querySelector(":invalid").focus();
    }
  });
}
