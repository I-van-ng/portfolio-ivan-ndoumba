/* ==========================================================================
   Portfolio Ivan Ndoumba Nguia — Interactions fluides
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.PORTFOLIO_CONFIG;
  if (!CFG) return;

  /* ------------------------------------------------------------------------
     1. Traductions FR / EN
     ------------------------------------------------------------------------ */
  const I18N = {
    fr: {
      skip: "Aller au contenu principal",
      "nav.about": "À propos",
      "nav.certs": "Certifications",
      "nav.skills": "Compétences",
      "nav.projects": "Projets",
      "nav.contact": "Contact",
      "hero.subtitle":
        "Développeur Web et Mobile, passionné d'Intelligence Artificielle et d'Innovation Numérique. Titulaire d'une Licence professionnelle en Génie logiciel (Université Numérique du Gabon).",
      "hero.ctaCerts": "Voir mes certifications",
      "hero.ctaContact": "Me contacter",
      "hero.m1v": "Licence Pro",
      "hero.m1": "Génie logiciel · UNG",
      "hero.m2v": "3 Certifs",
      "hero.m2": "Harvard · HackerRank · HubSpot",
      "hero.m3v": "Web et Mobile",
      "hero.m3": "IA et Innovation numérique",
      "hero.verified": "Profil certifié 2026",
      "hero.roleTag": "Web et Mobile · IA · Génie logiciel",
      "about.eyebrow": "À propos",
      "about.title": "Rigueur technique et vision produit.",
      "about.statement":
        "Concevoir des expériences digitales modernes, utiles et adaptées aux besoins réels.",
      "about.body":
        "Je suis Ndoumba Nguia Ivan, développeur web et mobile passionné par les technologies numériques, l'intelligence artificielle et la création de solutions innovantes. Diplômé d'une Licence professionnelle en Génie logiciel de l'Université Numérique du Gabon, j'allie socle académique, certifications internationales (Harvard CS50P, HackerRank, HubSpot) et sens de l'impact pour contribuer activement à la transformation numérique du Gabon.",
      "about.p1Title": "Web, Mobile et Génie logiciel",
      "about.p1Desc": "Licence professionnelle en Génie logiciel (Université Numérique du Gabon) et certification HackerRank Software Engineer.",
      "about.p2Title": "Python et Intelligence Artificielle",
      "about.p2Desc": "Développement Python validé par Harvard CS50P et intérêt actif pour l'IA et la création de solutions innovantes.",
      "about.p3Title": "Inbound Marketing et Impact",
      "about.p3Desc": "Création de contenu, stratégie sociale, conversion de leads (HubSpot Academy) et engagement pour la transformation numérique du Gabon.",
      "certs.eyebrow": "Preuves vérifiables",
      "certs.title": "Certifications",
      "certs.lead":
        "Cliquez sur un certificat pour l'ouvrir en plein écran, copier son identifiant officiel ou télécharger l'original.",
      "certs.preview": "Aperçu",
      "certs.zoom": "Agrandir",
      "certs.copyId": "Copier l'ID",
      "certs.copied": "ID copié ✓",
      "certs.verify": "Vérifier en ligne",
      "certs.download": "Télécharger",
      "certs.idLabel": "ID",
      "certs.openPdfFallback": "Ouvrir le fichier original",
      "filter.all": "Toutes",
      "filter.eng": "Ingénierie",
      "filter.mkt": "Marketing",
      "skills.eyebrow": "Savoir-faire",
      "skills.title": "Compétences clés",
      "skills.lead":
        "Des domaines directement adossés aux évaluations pratiques et certifications obtenues.",
      "projects.eyebrow": "Réalisations",
      "projects.title": "Projets sélectionnés",
      "projects.lead":
        "Applications web et web-mobiles déployées en ligne pour répondre à des besoins concrets au Gabon.",
      "projects.note": "Projets en production",
      "projects.templateBadge": "À personnaliser",
      "projects.liveBadge": "En ligne",
      "projects.details": "Détails",
      "projects.checklistTitle": "Pour publier ce projet (dans config.js)",
      "projects.highlightsTitle": "Fonctionnalités et points clés",
      "projects.repo": "Code source",
      "projects.live": "Visiter le site ↗",
      "contact.eyebrow": "Contact",
      "contact.title": "Construisons quelque chose d'utile.",
      "contact.lead":
        "Une opportunité en ingénierie logicielle, un besoin Python ou un projet d'acquisition ? Envoyez un message direct.",
      "contact.unset": "À renseigner dans config.js",
      "contact.locationLabel": "Disponibilité",
      "contact.emailLabel": "E-mail principal",
      "contact.secondaryEmailLabel": "E-mail secondaire",
      "contact.linkedinLabel": "LinkedIn",
      "contact.githubLabel": "GitHub",
      "contact.phoneLabel": "Téléphone et WhatsApp",
      "contact.whatsappAction": "WhatsApp ↗",
      "contact.copyAction": "Copier",
      "form.name": "Nom complet",
      "form.email": "Adresse e-mail",
      "form.subject": "Sujet",
      "form.message": "Message",
      "form.submit": "Envoyer le message",
      "form.errName": "Veuillez saisir votre nom.",
      "form.errEmail": "Veuillez saisir une adresse e-mail valide.",
      "form.errSubject": "Veuillez indiquer un sujet.",
      "form.errMessage": "Veuillez écrire un message d'au moins 10 caractères.",
      "form.sentMailto": "Ouverture de votre messagerie avec le message pré-rempli…",
      "form.sentCopied": "Message validé et copié ! Renseignez votre e-mail dans config.js pour activer l'envoi direct.",
      "footer.rights": "Tous droits réservés.",
      "toast.copied": "Copié dans le presse-papiers"
    },
    en: {
      skip: "Skip to main content",
      "nav.about": "About",
      "nav.certs": "Certifications",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.subtitle":
        "Web et Mobile Developer, passionate about Artificial Intelligence and Digital Innovation. Holding a Professional Bachelor's degree in Software Engineering (Digital University of Gabon).",
      "hero.ctaCerts": "View certifications",
      "hero.ctaContact": "Get in touch",
      "hero.m1v": "B.Sc. Pro",
      "hero.m1": "Software Eng. · UNG",
      "hero.m2v": "3 Certs",
      "hero.m2": "Harvard · HackerRank · HubSpot",
      "hero.m3v": "Web et Mobile",
      "hero.m3": "AI et Digital Innovation",
      "hero.verified": "Certified profile 2026",
      "hero.roleTag": "Web et Mobile · AI · Software Eng.",
      "about.eyebrow": "About",
      "about.title": "Technical rigor et product vision.",
      "about.statement":
        "Designing modern, useful digital experiences tailored to real-world needs.",
      "about.body":
        "I am Ndoumba Nguia Ivan, a web and mobile developer passionate about digital technologies, artificial intelligence, and building innovative solutions. Holding a Professional Bachelor's degree in Software Engineering from the Digital University of Gabon, I combine academic rigor, global certifications (Harvard CS50P, HackerRank, HubSpot), and product focus to contribute to Gabon's digital transformation.",
      "about.p1Title": "Web, Mobile et Software Eng.",
      "about.p1Desc": "Professional Bachelor's in Software Engineering (Digital University of Gabon) and HackerRank Software Engineer certified.",
      "about.p2Title": "Python et Artificial Intelligence",
      "about.p2Desc": "Python engineering validated by Harvard CS50P and active focus on AI-driven innovative solutions.",
      "about.p3Title": "Inbound Marketing et Impact",
      "about.p3Desc": "Content creation, social strategy, lead conversion (HubSpot Academy), and commitment to Gabon's digital transformation.",
      "certs.eyebrow": "Verified credentials",
      "certs.title": "Certifications",
      "certs.lead":
        "Click any certificate to inspect it full screen, copy its official credential ID, or download the original file.",
      "certs.preview": "Preview",
      "certs.zoom": "Expand",
      "certs.copyId": "Copy ID",
      "certs.copied": "ID copied ✓",
      "certs.verify": "Verify online",
      "certs.download": "Download",
      "certs.idLabel": "ID",
      "certs.openPdfFallback": "Open original file",
      "filter.all": "All",
      "filter.eng": "Engineering",
      "filter.mkt": "Marketing",
      "skills.eyebrow": "Expertise",
      "skills.title": "Core Skills",
      "skills.lead":
        "Capabilities directly backed by hands-on assessments and verified certifications.",
      "projects.eyebrow": "Selected Work",
      "projects.title": "Featured Projects",
      "projects.lead":
        "Production web and mobile-first applications built to address real-world needs in Gabon.",
      "projects.note": "Live deployments",
      "projects.templateBadge": "Template",
      "projects.liveBadge": "Live",
      "projects.details": "Details",
      "projects.checklistTitle": "To publish this project (in config.js)",
      "projects.highlightsTitle": "Key highlights et features",
      "projects.repo": "Source code",
      "projects.live": "Visit site ↗",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's build something useful.",
      "contact.lead":
        "A software engineering opportunity, a Python build, or an acquisition project? Send a direct note.",
      "contact.unset": "Set in config.js",
      "contact.locationLabel": "Availability",
      "contact.emailLabel": "Primary Email",
      "contact.secondaryEmailLabel": "Secondary Email",
      "contact.linkedinLabel": "LinkedIn",
      "contact.githubLabel": "GitHub",
      "contact.phoneLabel": "Phone et WhatsApp",
      "contact.whatsappAction": "WhatsApp ↗",
      "contact.copyAction": "Copy",
      "form.name": "Full name",
      "form.email": "Email address",
      "form.subject": "Subject",
      "form.message": "Message",
      "form.submit": "Send message",
      "form.errName": "Please enter your name.",
      "form.errEmail": "Please enter a valid email address.",
      "form.errSubject": "Please enter a subject.",
      "form.errMessage": "Please write at least 10 characters.",
      "form.sentMailto": "Opening your email client with the pre-filled message…",
      "form.sentCopied": "Message validated et copied! Add your email in config.js to enable direct mailto sending.",
      "footer.rights": "All rights reserved.",
      "toast.copied": "Copied to clipboard"
    }
  };

  let state = {
    lang: (function () {
      try {
        return localStorage.getItem("portfolio-lang") === "en" ? "en" : "fr";
      } catch (e) {
        return "fr";
      }
    })(),
    certFilter: "all",
    skillFilter: "all",
    activeCertIdx: 0
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.fr[key] || key;
  const pick = (val) => (val && typeof val === "object" ? val[state.lang] || val.fr || "" : val || "");

  /* ------------------------------------------------------------------------
     2. Utilitaires
     ------------------------------------------------------------------------ */
  const el = (id) => document.getElementById(id);
  let toastTimer = null;

  function showToast(msg) {
    const toast = el("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function copyText(text, customMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(customMsg || t("toast.copied"));
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  /* ------------------------------------------------------------------------
     3. Pilule glissante pour les filtres segmentés
     ------------------------------------------------------------------------ */
  function updateSegmentedThumb(container) {
    const thumb = container.querySelector(".segmented-thumb");
    const active = container.querySelector(".segmented-btn.active");
    if (!thumb || !active) return;
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    const x = aRect.left - cRect.left + container.scrollLeft - 4;
    thumb.style.width = `${aRect.width}px`;
    thumb.style.transform = `translateX(${Math.max(0, x)}px)`;
  }

  function bindSegmented(id, onChange) {
    const container = el(id);
    if (!container) return;
    const btns = container.querySelectorAll(".segmented-btn");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        updateSegmentedThumb(container);
        onChange(btn.dataset.filter);
      });
    });
    requestAnimationFrame(() => updateSegmentedThumb(container));
  }

  /* ------------------------------------------------------------------------
     4. Rendu des sections dynamiques
     ------------------------------------------------------------------------ */
  function renderProfile() {
    el("brand-initials").textContent = CFG.profile.initials;
    el("brand-name").textContent = CFG.profile.name.split(" ").slice(0, 2).join(" ");
    el("availability-text").textContent = pick(CFG.profile.availability);
    el("footer-location").textContent = pick(CFG.profile.location);
    el("year").textContent = new Date().getFullYear();
  }

  function renderCertifications() {
    const grid = el("cert-grid");
    const list = CFG.certifications.filter((c) => state.certFilter === "all" || c.category === state.certFilter);

    grid.innerHTML = list
      .map((cert) => {
        const globalIdx = CFG.certifications.findIndex((x) => x.id === cert.id);
        const verifyBtn = cert.verifyUrl
          ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm pressable">${escapeHtml(t("certs.verify"))}</a>`
          : "";

        return `
          <article class="cert-card" data-cert-idx="${globalIdx}">
            <button type="button" class="cert-preview-btn" data-open-cert="${globalIdx}" aria-label="${escapeHtml(t("certs.preview"))} — ${escapeHtml(pick(cert.title))}">
              <img class="cert-preview-img" src="${escapeHtml(cert.previewImage)}" alt="${escapeHtml(cert.issuer)} — ${escapeHtml(pick(cert.title))}" loading="lazy" />
              <span class="cert-zoom-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                ${escapeHtml(t("certs.zoom"))}
              </span>
            </button>

            <div class="cert-body">
              <div class="cert-meta-top">
                <span class="issuer-chip">
                  <span class="issuer-dot" style="background:${escapeHtml(cert.accent)}"></span>
                  ${escapeHtml(cert.issuer)}
                </span>
                <span class="cert-date">${escapeHtml(pick(cert.dateLabel))}</span>
              </div>

              <h3 class="cert-title">${escapeHtml(pick(cert.title))}</h3>
              <p class="cert-summary">${escapeHtml(pick(cert.summary))}</p>

              <div class="tag-row">
                ${cert.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
              </div>

              <div class="cert-id-bar" title="${escapeHtml(cert.credentialId)}">
                <span class="cert-id-text">${escapeHtml(t("certs.idLabel"))}: ${escapeHtml(cert.credentialId)}</span>
                <button type="button" class="copy-mini pressable" data-copy="${escapeHtml(cert.credentialId)}">${escapeHtml(t("certs.copyId"))}</button>
              </div>

              <div class="cert-actions">
                <button type="button" class="btn btn-primary btn-sm pressable" data-open-cert="${globalIdx}">${escapeHtml(t("certs.preview"))}</button>
                ${verifyBtn}
                <a href="${escapeHtml(cert.originalFile)}" download class="btn btn-secondary btn-sm pressable">${escapeHtml(cert.fileLabel)}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Fallback propre si une image preview PNG est absente ou en cours de génération
    grid.querySelectorAll(".cert-preview-img").forEach((img) => {
      img.addEventListener("error", () => {
        const parent = img.parentElement;
        img.remove();
        const fb = document.createElement("div");
        fb.className = "cert-preview-fallback";
        fb.textContent = img.alt;
        parent.prepend(fb);
      });
    });

    grid.querySelectorAll("[data-open-cert]").forEach((btn) => {
      btn.addEventListener("click", () => openCertModal(Number(btn.dataset.openCert)));
    });

    grid.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, t("certs.copied")));
    });
  }

  function renderSkills() {
    const grid = el("skills-grid");
    const list = CFG.skills.filter((s) => state.skillFilter === "all" || s.category === state.skillFilter);

    grid.innerHTML = list
      .map(
        (group) => `
          <article class="skill-card">
            <div class="skill-card-head">
              <h3>${escapeHtml(pick(group.title))}</h3>
              <span class="skill-count">0${group.items.length}</span>
            </div>
            <p>${escapeHtml(pick(group.description))}</p>
            <div class="skill-list">
              ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderProjects() {
    const grid = el("projects-grid");
    const glyphMap = {
      python: "def build_solution(): -> verified",
      code: "GET /api/v1/projects  200 OK",
      growth: "content -> social -> leads -> value"
    };

    grid.innerHTML = CFG.projects
      .map((proj, idx) => {
        const liveStatusPill = proj.liveUrl
          ? `<span class="project-shot-pill"><span class="project-live-dot" aria-hidden="true"></span>${escapeHtml(t("projects.liveBadge"))}</span>`
          : proj.isTemplate
            ? `<span class="template-chip">${escapeHtml(t("projects.templateBadge"))}</span>`
            : "";

        const visualBlock = proj.previewImage
          ? `
            <button type="button" class="project-shot-btn" data-open-project="${idx}" aria-label="${escapeHtml(t("projects.details"))} — ${escapeHtml(pick(proj.title))}">
              <img class="project-shot-img" src="${escapeHtml(proj.previewImage)}" alt="${escapeHtml(pick(proj.title))}" loading="lazy" />
              <div class="project-shot-overlay" aria-hidden="true"></div>
              <div class="project-shot-top">
                <span class="project-shot-pill">${escapeHtml(pick(proj.badge))}</span>
                ${liveStatusPill}
              </div>
            </button>
          `
          : `
            <div class="project-visual project-visual--${escapeHtml(proj.visual)}">
              <div class="project-visual-grid" aria-hidden="true"></div>
              <div class="project-visual-top">
                <span class="project-visual-badge">${escapeHtml(pick(proj.badge))}</span>
                ${liveStatusPill}
              </div>
              <div class="project-visual-glyph">${escapeHtml(glyphMap[proj.visual] || "")}</div>
            </div>
          `;

        const liveLink = proj.liveUrl
          ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm pressable">${escapeHtml(t("projects.live"))}</a>`
          : "";

        return `
          <article class="project-card">
            ${visualBlock}

            <div class="project-body">
              <h3 class="project-title">${escapeHtml(pick(proj.title))}</h3>
              <p class="project-summary">${escapeHtml(pick(proj.summary))}</p>

              <div class="tag-row">
                ${proj.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("")}
              </div>

              <div class="project-footer">
                <span class="cert-date">${escapeHtml(proj.year)}</span>
                <div class="project-footer-actions">
                  <button type="button" class="btn btn-secondary btn-sm pressable" data-open-project="${idx}">
                    ${escapeHtml(t("projects.details"))}
                  </button>
                  ${liveLink}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(Number(btn.dataset.openProject)));
    });
  }

  function renderContactLinks() {
    const wrap = el("contact-links");
    const p = CFG.profile;

    const entries = [
      {
        label: t("contact.locationLabel"),
        value: pick(p.location),
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        href: null,
        copy: null,
        external: false
      }
    ];

    if (p.email) {
      entries.push({
        label: p.secondaryEmail ? t("contact.emailLabel") : "E-mail",
        value: p.email,
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
        href: `mailto:${p.email}`,
        copy: p.email,
        external: false
      });
    }

    if (p.secondaryEmail) {
      entries.push({
        label: t("contact.secondaryEmailLabel"),
        value: p.secondaryEmail,
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
        href: `mailto:${p.secondaryEmail}`,
        copy: p.secondaryEmail,
        external: false
      });
    }

    if (p.phone) {
      const cleanTel = p.phone.replace(/[^\d+]/g, "");
      const waDigits = (p.whatsapp || p.phone).replace(/\D/g, "");
      entries.push({
        label: t("contact.phoneLabel"),
        value: p.phone,
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
        href: `tel:${cleanTel}`,
        copy: p.phone,
        whatsappUrl: waDigits ? `https://wa.me/${waDigits}` : null,
        external: false
      });
    }

    if (p.linkedin) {
      entries.push({
        label: t("contact.linkedinLabel"),
        value: p.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
        href: p.linkedin,
        copy: null,
        external: true
      });
    }

    if (p.github) {
      entries.push({
        label: t("contact.githubLabel"),
        value: p.github.replace(/^https?:\/\/(www\.)?/, ""),
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
        href: p.github,
        copy: null,
        external: true
      });
    }

    wrap.innerHTML = entries
      .map((item) => {
        const leftContent = `
          <span class="contact-link-icon" aria-hidden="true">${item.icon}</span>
          <div style="min-width:0;">
            <span class="contact-link-label">${escapeHtml(item.label)}</span>
            <span class="contact-link-value">${escapeHtml(item.value)}</span>
          </div>
        `;

        if (item.href && (item.copy || item.whatsappUrl)) {
          const waBtn = item.whatsappUrl
            ? `<a href="${escapeHtml(item.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="copy-mini copy-mini--wa pressable">${escapeHtml(t("contact.whatsappAction"))}</a>`
            : "";
          const copyBtn = item.copy
            ? `<button type="button" class="copy-mini pressable" data-copy-contact="${escapeHtml(item.copy)}">${escapeHtml(t("contact.copyAction"))}</button>`
            : "";
          return `
            <div class="contact-link-card">
              <a class="contact-link-left" href="${escapeHtml(item.href)}">${leftContent}</a>
              <div class="contact-card-actions">${waBtn}${copyBtn}</div>
            </div>
          `;
        }

        if (item.href) {
          const attrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `
            <a class="contact-link-card" href="${escapeHtml(item.href)}"${attrs}>
              <div class="contact-link-left">${leftContent}</div>
              <span aria-hidden="true" style="color:var(--text-tertiary);font-size:0.9rem;">↗</span>
            </a>
          `;
        }

        return `
          <div class="contact-link-card">
            <div class="contact-link-left">${leftContent}</div>
          </div>
        `;
      })
      .join("");

    wrap.querySelectorAll("[data-copy-contact]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copyContact));
    });
  }

  /* ------------------------------------------------------------------------
     5. Modales (Certificat plein écran et Détail projet)
     ------------------------------------------------------------------------ */
  const certModal = el("cert-modal");
  const certImg = el("cert-modal-img");

  function populateCertModal(idx) {
    state.activeCertIdx = (idx + CFG.certifications.length) % CFG.certifications.length;
    const cert = CFG.certifications[state.activeCertIdx];
    el("cert-modal-issuer").textContent = `${cert.issuer} · ${pick(cert.dateLabel)}`;
    el("cert-modal-title").textContent = pick(cert.title);
    el("cert-modal-meta").textContent = `${cert.signatory} · ${t("certs.idLabel")}: ${cert.credentialId}`;
    certImg.classList.remove("zoomed");
    certImg.src = cert.previewImage;
    certImg.alt = `${cert.issuer} — ${pick(cert.title)}`;

    const verify = el("cert-modal-verify");
    if (cert.verifyUrl) {
      verify.href = cert.verifyUrl;
      verify.hidden = false;
    } else {
      verify.hidden = true;
    }

    const dl = el("cert-modal-download");
    dl.href = cert.originalFile;
    dl.textContent = `${t("certs.download")} (${cert.fileLabel})`;

    el("cert-modal-copy").onclick = () => copyText(cert.credentialId, t("certs.copied"));
  }

  function openCertModal(idx) {
    populateCertModal(idx);
    certModal.hidden = false;
    requestAnimationFrame(() => certModal.classList.add("open"));
    document.body.style.overflow = "hidden";
    el("cert-close").focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!modalEl.classList.contains("open")) modalEl.hidden = true;
    }, 260);
  }

  certImg.addEventListener("click", () => certImg.classList.toggle("zoomed"));
  el("cert-prev").addEventListener("click", () => populateCertModal(state.activeCertIdx - 1));
  el("cert-next").addEventListener("click", () => populateCertModal(state.activeCertIdx + 1));
  el("cert-close").addEventListener("click", () => closeModal(certModal));
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeModal(certModal);
  });

  const projectModal = el("project-modal");

  function openProjectModal(idx) {
    const proj = CFG.projects[idx];
    if (!proj) return;
    el("project-modal-badge").textContent = proj.isTemplate
      ? `${pick(proj.badge)} · ${t("projects.templateBadge")}`
      : pick(proj.badge);
    el("project-modal-title").textContent = pick(proj.title);
    const modalImg = el("project-modal-img");
    if (proj.previewImage) {
      modalImg.src = proj.previewImage;
      modalImg.alt = pick(proj.title);
      modalImg.hidden = false;
    } else {
      modalImg.hidden = true;
      modalImg.src = "";
    }
    el("project-modal-summary").textContent = pick(proj.summary);
    el("project-modal-stack").innerHTML = proj.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("");
    el("project-modal-list-label").textContent = proj.isTemplate ? t("projects.checklistTitle") : t("projects.highlightsTitle");
    el("project-modal-list").innerHTML = pick(proj.highlights).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    el("project-modal-year").textContent = proj.year;

    const actions = el("project-modal-actions");
    const buttons = [];
    if (proj.repoUrl) {
      buttons.push(`<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm pressable">${escapeHtml(t("projects.repo"))}</a>`);
    }
    if (proj.liveUrl) {
      buttons.push(`<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm pressable">${escapeHtml(t("projects.live"))}</a>`);
    }
    if (!buttons.length) {
      buttons.push(`<button type="button" class="btn btn-primary btn-sm pressable" id="proj-modal-done">OK</button>`);
    }
    actions.innerHTML = buttons.join("");
    const okBtn = el("proj-modal-done");
    if (okBtn) okBtn.addEventListener("click", () => closeModal(projectModal));

    projectModal.hidden = false;
    requestAnimationFrame(() => projectModal.classList.add("open"));
    document.body.style.overflow = "hidden";
    el("project-close").focus();
  }

  el("project-close").addEventListener("click", () => closeModal(projectModal));
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (certModal.classList.contains("open")) closeModal(certModal);
      if (projectModal.classList.contains("open")) closeModal(projectModal);
      if (el("mobile-drawer").classList.contains("open")) toggleMobileDrawer(false);
    }
    if (certModal.classList.contains("open")) {
      if (e.key === "ArrowRight") populateCertModal(state.activeCertIdx + 1);
      if (e.key === "ArrowLeft") populateCertModal(state.activeCertIdx - 1);
    }
  });

  /* ------------------------------------------------------------------------
     6. Langue et Thème
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch (e) {}

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const val = t(key);
      if (val) node.textContent = val;
    });

    renderProfile();
    renderCertifications();
    renderSkills();
    renderProjects();
    renderContactLinks();

    requestAnimationFrame(() => {
      updateSegmentedThumb(el("cert-filter"));
      updateSegmentedThumb(el("skill-filter"));
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  el("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (e) {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = next === "dark" ? "#0b0c0f" : "#f6f6f8";
  });

  /* ------------------------------------------------------------------------
     7. Navigation, menu mobile et scroll reveal
     ------------------------------------------------------------------------ */
  const header = el("site-header");
  const menuToggle = el("menu-toggle");
  const drawer = el("mobile-drawer");

  function toggleMobileDrawer(open) {
    drawer.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", () => {
    toggleMobileDrawer(!drawer.classList.contains("open"));
  });
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleMobileDrawer(false));
  });

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
      if (window.scrollY < 120) {
        navLinks.forEach((link) => link.classList.remove("active"));
      }
    },
    { passive: true }
  );

  // Surbrillance du lien de section actif
  const sectionIds = ["top", "about", "certifications", "skills", "projects", "contact"];
  const navLinks = document.querySelectorAll(".nav-link");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sectionIds.forEach((id) => {
    const s = el(id);
    if (s) navObserver.observe(s);
  });

  // Apparition douce au scroll
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

  /* ------------------------------------------------------------------------
     8. Inclinaison subtile du portrait (desktop uniquement, sans reduced-motion)
     ------------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = el("portrait-stage");
  const card = el("portrait-card");

  if (stage && card && !prefersReduced && window.matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * 7;
      const rotX = (0.5 - py) * 7;
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
    stage.addEventListener("pointerleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
     9. Formulaire de contact (validation inline + mailto / copie)
     ------------------------------------------------------------------------ */
  const form = el("contact-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = el("c-name").value.trim();
    const email = el("c-email").value.trim();
    const subject = el("c-subject").value.trim();
    const message = el("c-message").value.trim();

    const errors = {
      name: name ? "" : t("form.errName"),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : t("form.errEmail"),
      subject: subject ? "" : t("form.errSubject"),
      message: message.length >= 10 ? "" : t("form.errMessage")
    };

    el("err-name").textContent = errors.name;
    el("err-email").textContent = errors.email;
    el("err-subject").textContent = errors.subject;
    el("err-message").textContent = errors.message;

    const status = el("form-status");
    if (Object.values(errors).some(Boolean)) {
      status.textContent = "";
      status.classList.remove("success");
      return;
    }

    const bodyText = `Nom: ${name}\nEmail: ${email}\n\n${message}`;
    if (CFG.profile.email) {
      const mailto = `mailto:${CFG.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      status.textContent = t("form.sentMailto");
      status.classList.add("success");
      window.location.href = mailto;
    } else {
      await copyText(`Sujet: ${subject}\n${bodyText}`, t("toast.copied"));
      status.textContent = t("form.sentCopied");
      status.classList.add("success");
    }
    form.reset();
  });

  /* ------------------------------------------------------------------------
     10. Initialisation
     ------------------------------------------------------------------------ */
  bindSegmented("cert-filter", (filter) => {
    state.certFilter = filter;
    renderCertifications();
  });
  bindSegmented("skill-filter", (filter) => {
    state.skillFilter = filter;
    renderSkills();
  });

  window.addEventListener("resize", () => {
    updateSegmentedThumb(el("cert-filter"));
    updateSegmentedThumb(el("skill-filter"));
  });

  applyLanguage(state.lang);
})();
