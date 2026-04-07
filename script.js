const WHATSAPP_NUMBER = "5511976501127"; // Troque pelo número real com DDI + DDD

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const leadForm = document.getElementById("leadForm");
const formFeedback = document.getElementById("formFeedback");
const directWhatsapp = document.getElementById("directWhatsapp");

menuToggle?.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => mobileMenu.classList.remove("active"));
});

function sanitizePhone(phone) {
  return phone.replace(/\D/g, "");
}

function buildWhatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

directWhatsapp.href = buildWhatsappLink(
  "Olá! Tenho interesse em linhas corporativas para minha empresa e gostaria de receber uma proposta."
);

leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const linhas = document.getElementById("linhas").value;

  if (!nome || !empresa || !telefone || !linhas) {
    formFeedback.textContent = "Preencha todos os campos antes de continuar.";
    return;
  }

  const telefoneLimpo = sanitizePhone(telefone);

  const message = `Olá! Tenho interesse em linhas corporativas.

Nome: ${nome}
Empresa: ${empresa}
WhatsApp: ${telefoneLimpo}
Quantidade de linhas: ${linhas}`;

  formFeedback.textContent = "Abrindo WhatsApp...";
  window.open(buildWhatsappLink(message), "_blank");
  leadForm.reset();
});
