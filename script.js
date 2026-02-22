// ========= CONFIG =========
const WHATSAPP_NUMBER = "5551991338688"; // <- troque aqui (DDI+DDD+numero, sem espaços)
const BRAND_NAME = "Rodrigo Systems";

// Mensagem base
function buildMessage({ plan = "", nome = "", negocio = "", cidade = "" } = {}) {
  const lines = [
    `Olá! Quero um Cardápio Digital com Carrinho e WhatsApp.`,
    plan ? `Plano: ${plan}` : "",
    nome ? `Nome: ${nome}` : "",
    negocio ? `Delivery: ${negocio}` : "",
    cidade ? `Cidade: ${cidade}` : "",
    "",
    `Quero: categorias, produtos com fotos, carrinho (qtd + observações), total automático e finalização no WhatsApp.`,
    `Stack: React + TypeScript + Vite (Tailwind + shadcn/ui).`,
  ].filter(Boolean);

  return lines.join("\n");
}

function openWhatsApp(message) {
  const text = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// ========= CTA buttons =========
document.getElementById("btnWhatsHero")?.addEventListener("click", () => {
  openWhatsApp(buildMessage({}));
});

document.getElementById("btnWhatsFloat")?.addEventListener("click", () => {
  openWhatsApp(buildMessage({}));
});

document.getElementById("btnWhatsForm")?.addEventListener("click", () => {
  const nome = document.getElementById("nome")?.value?.trim() || "";
  const negocio = document.getElementById("negocio")?.value?.trim() || "";
  const cidade = document.getElementById("cidade")?.value?.trim() || "";
  openWhatsApp(buildMessage({ nome, negocio, cidade }));
});

// Buttons dos planos
document.querySelectorAll("[data-plan]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const plan = e.currentTarget.getAttribute("data-plan");
    openWhatsApp(buildMessage({ plan }));
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Pequena suavização do scroll (opcional)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
