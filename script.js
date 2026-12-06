// IMPORTANTE:
// Cambia este número por el WhatsApp real de Easy Website.
// Escribe código de país + número, sin +, espacios ni guiones.
// Ejemplo: 529981234567

const WHATSAPP_NUMBER = "52XXXXXXXXXX";


// ========================================
// MENÚ DE NAVEGACIÓN
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navlinks = document.getElementById("navlinks");

if (menuBtn && navlinks) {

  menuBtn.addEventListener("click", () => {
    navlinks.classList.toggle("open");

    const abierto = navlinks.classList.contains("open");

    menuBtn.setAttribute("aria-expanded", abierto);
  });

  navlinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      navlinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });

  });

}


// ========================================
// AÑO AUTOMÁTICO DEL FOOTER
// ========================================

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ========================================
// FUNCIÓN PARA ABRIR WHATSAPP
// ========================================

function openWhatsApp(message) {

  if (WHATSAPP_NUMBER.includes("X")) {
    alert(
      "Falta configurar el número de WhatsApp de Easy Website en script.js."
    );
    return;
  }

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");

}


// ========================================
// BOTONES DE WHATSAPP
// ========================================

document.querySelectorAll("[data-whatsapp]").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    const message =
      button.dataset.message ||
      "Hola, quiero información sobre Easy Website.";

    openWhatsApp(message);

  });

});


// ========================================
// SELECCIONAR PLAN AUTOMÁTICAMENTE
// ========================================

document.querySelectorAll("[data-plan]").forEach(link => {

  link.addEventListener("click", () => {

    const selector = document.getElementById("plan");

    if (selector) {
      const plan = link.dataset.plan;

      if (plan === "Plan Básico") {
        selector.value = "Plan Básico";
      }

      if (plan === "Plan Intermedio") {
        selector.value = "Plan Intermedio";
      }
    }

  });

});


// ========================================
// FORMULARIO DE CONTACTO
// ========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const form = new FormData(contactForm);

    const message = [

      "Hola, me interesa conocer más sobre Easy Website.",
      "",
      "Nombre: " + form.get("nombre"),
      "Negocio: " + (form.get("negocio") || "No especificado"),
      "Plan de interés: " + form.get("plan"),
      "Mensaje: " + (form.get("mensaje") || "Sin mensaje adicional")

    ].join("\n");

    openWhatsApp(message);

  });

}
