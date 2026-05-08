// Atualize este objeto para trocar dados pessoais, links e projetos.
const siteData = {
  profile: {
    name: "Saymon Silva",
    initials: "SS",
    email: "contato@seudominio.com",
    whatsapp: "351910000000",
  },
  techStack: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "SEO básico",
    "Design responsivo",
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/seuusuario" },
    { label: "LinkedIn", href: "https://linkedin.com/in/seuusuario" },
    { label: "Email", href: "" },
  ],
  portfolio: [
    {
      title: "Site de Pizzaria",
      category: "Pizzaria",
      description:
        "Projeto com identidade quente e marcante, destacando cardápio, sabores principais e canais de pedido.",
      tech: ["HTML", "CSS", "Layout responsivo"],
      liveUrl: "./pizzaria/index.html",
      codeUrl: "",
      toneA: "#7c2d12",
      toneB: "#f97316",
    },
    {
      title: "Site de Barbearia",
      category: "Barbearia",
      description:
        "Landing page com atmosfera premium para apresentar serviços, experiência do cliente e agendamento.",
      tech: ["HTML", "CSS", "Visual premium"],
      liveUrl: "./barbearia/index.html",
      codeUrl: "",
      toneA: "#111111",
      toneB: "#d4af37",
    },
    {
      title: "Site de Blog",
      category: "Blog editorial",
      description:
        "Estrutura editorial moderna com artigo em destaque, grid de posts e área de newsletter.",
      tech: ["HTML", "CSS", "Tipografia forte"],
      liveUrl: "./blog/index.html",
      codeUrl: "",
      toneA: "#274c77",
      toneB: "#6f1d1b",
    },
    {
      title: "Loja de Roupas",
      category: "Moda e e-commerce",
      description:
        "Conceito visual fashion com coleção em destaque, categorias e composição de looks para vitrine.",
      tech: ["HTML", "CSS", "Estética fashion"],
      liveUrl: "./loja-roupas/index.html",
      codeUrl: "",
      toneA: "#6b3f53",
      toneB: "#c4939a",
    },
  ],
  services: [
    {
      name: "Landing pages",
      subtitle: "Para campanhas e captação",
      description:
        "Páginas enxutas, rápidas e estratégicas para apresentar uma oferta e conduzir o visitante até o contato.",
      points: [
        "Estrutura focada em conversão",
        "CTA destacados e leitura escaneável",
        "Entrega responsiva e otimizada",
      ],
    },
    {
      name: "Sites institucionais",
      subtitle: "Para empresas e profissionais",
      description:
        "Websites profissionais para mostrar serviços, construir autoridade e gerar confiança com visual moderno.",
      points: [
        "Seções completas e navegação intuitiva",
        "Base preparada para SEO",
        "Conteúdo fácil de atualizar",
      ],
    },
    {
      name: "Parceria contínua",
      subtitle: "Ajustes, evolução e suporte",
      description:
        "Modelo flexível para melhorias, novas páginas, manutenção visual e evolução progressiva do projeto.",
      points: [
        "Atualizações sob demanda",
        "Acompanhamento por prioridades",
        "Apoio para novas necessidades",
      ],
    },
  ],
};

const brandText = document.querySelector(".brand-text");
const brandMark = document.querySelector(".brand-mark");
const pageTitle = document.querySelector("title");
const authorMeta = document.querySelector('meta[name="author"]');
const emailLink = document.getElementById("email-link");
const whatsappLink = document.getElementById("whatsapp-link");
const techList = document.getElementById("tech-list");
const portfolioGrid = document.getElementById("portfolio-grid");
const servicesGrid = document.getElementById("services-grid");
const socialLinks = document.getElementById("social-links");
const currentYear = document.getElementById("current-year");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navItems = document.querySelectorAll(".nav-menu a");
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

function applyProfile() {
  document.title = `${siteData.profile.name} | Desenvolvedor Web`;
  brandText.textContent = siteData.profile.name;
  brandMark.textContent = siteData.profile.initials;
  pageTitle.textContent = `${siteData.profile.name} | Desenvolvedor Web`;
  authorMeta.setAttribute("content", siteData.profile.name);
  emailLink.href = `mailto:${siteData.profile.email}`;
  whatsappLink.href = `https://wa.me/${siteData.profile.whatsapp}`;
  const emailSocial = siteData.socialLinks.find((link) => link.label === "Email");
  if (emailSocial) {
    emailSocial.href = `mailto:${siteData.profile.email}`;
  }
}

function renderTech() {
  techList.innerHTML = siteData.techStack
    .map((tech) => `<span class="chip">${tech}</span>`)
    .join("");
}

function renderPortfolio() {
  portfolioGrid.innerHTML = siteData.portfolio
    .map(
      (project) => `
        <article class="portfolio-card reveal" style="--card-tone-a:${project.toneA}; --card-tone-b:${project.toneB};">
          <div class="portfolio-visual">
            <div class="browser-chrome">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="preview-copy">
              <small>${project.category}</small>
              <strong>${project.title}</strong>
            </div>
          </div>
          <div class="portfolio-body">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <ul class="portfolio-tech">
              ${project.tech.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <div class="portfolio-links">
              <a class="text-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">Ver site</a>
              ${project.codeUrl ? `<a class="text-link" href="${project.codeUrl}" target="_blank" rel="noreferrer">Código</a>` : ""}
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderServices() {
  servicesGrid.innerHTML = siteData.services
    .map(
      (service) => `
        <article class="service-card reveal">
          <span class="service-meta">${service.subtitle}</span>
          <div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
          </div>
          <ul class="service-points">
            ${service.points.map((point) => `<li>${point}</li>`).join("")}
          </ul>
        </article>
      `,
    )
    .join("");
}

function renderSocialLinks() {
  socialLinks.innerHTML = siteData.socialLinks
    .map(
      (link) =>
        `<a class="social-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`,
    )
    .join("");
}

function setupMenu() {
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("is-open");
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
    });
  });
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    },
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupForm() {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const name = data.get("name")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const message = data.get("message")?.toString().trim();

    const subject = encodeURIComponent(`Pedido de orçamento - ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`,
    );

    window.location.href = `mailto:${siteData.profile.email}?subject=${subject}&body=${body}`;
    formNote.textContent =
      "A mensagem foi preparada no seu cliente de email. Se preferir, use também o WhatsApp.";
    contactForm.reset();
  });
}

function setYear() {
  currentYear.textContent = new Date().getFullYear();
}

applyProfile();
renderTech();
renderPortfolio();
renderServices();
renderSocialLinks();
setupMenu();
setupReveal();
setupForm();
setYear();
