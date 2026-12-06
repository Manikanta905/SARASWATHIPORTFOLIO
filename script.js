const CONFIG = {
  linkedinUrl: "",
  projectGithubUrl: "",
  contactEmail: "nerellasaraswathi3@gmail.com",
  contactEndpoint: ""
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const roleText = document.getElementById("roleText");
const roles = [
  "ECE Student",
  "Technology Enthusiast",
  "IoT Project Developer",
  "Aspiring Software Developer"
];
let roleIndex = 0;
let roleTimer;

function rotateRole() {
  roleIndex = (roleIndex + 1) % roles.length;
  roleText.style.opacity = "0";
  roleText.style.transform = "translateY(8px)";

  window.setTimeout(() => {
    roleText.textContent = roles[roleIndex];
    roleText.style.transition = "opacity .45s ease, transform .45s ease";
    roleText.style.opacity = "1";
    roleText.style.transform = "translateY(0)";
  }, prefersReducedMotion ? 0 : 260);
}

function startRoleRotator() {
  roleTimer = window.setInterval(rotateRole, 2800);
}

function splitHeroTitle() {
  const title = document.getElementById("heroTitle");
  const text = title.textContent.trim();
  title.setAttribute("aria-label", text);

  let letterIndex = 0;

  const wrapTextNode = (node) => {
    const fragment = document.createDocumentFragment();

    Array.from(node.textContent).forEach((char) => {
      const span = document.createElement("span");

      if (char === " ") {
        span.className = "letter-space";
        span.textContent = " ";
      } else {
        span.className = "letter";
        span.style.setProperty("--i", letterIndex);
        span.setAttribute("aria-hidden", "true");
        span.textContent = char;
        letterIndex += 1;
      }

      fragment.appendChild(span);
    });

    node.replaceWith(fragment);
  };

  const wrapChildren = (element) => {
    Array.from(element.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        wrapTextNode(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        wrapChildren(node);
      }
    });
  };

  wrapChildren(title);
}

function createParticles() {
  if (prefersReducedMotion) return;

  const field = document.getElementById("particleField");
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 42; i += 1) {
    const particle = document.createElement("span");
    const size = 2 + Math.random() * 5;
    const mint = Math.random() > 0.72;

    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--opacity", `${0.22 + Math.random() * 0.48}`);
    particle.style.setProperty("--duration", `${7 + Math.random() * 12}s`);
    particle.style.setProperty("--delay", `${Math.random() * -12}s`);
    particle.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 180}px`);
    particle.style.setProperty("--drift-y", `${(Math.random() - 0.5) * 220}px`);

    if (mint) {
      particle.style.background = "radial-gradient(circle, #DFFBF0, rgba(167,243,208,.08) 70%)";
      particle.style.boxShadow = "0 0 18px rgba(167,243,208,.35)";
    }

    fragment.appendChild(particle);
  }

  field.appendChild(fragment);
}

function setupNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
    document.getElementById("backToTop").classList.toggle("visible", window.scrollY > 650);
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const targets = links
    .map((link) => ({
      link,
      target: document.querySelector(link.getAttribute("href"))
    }))
    .filter((item) => item.target);

  const update = () => {
    const offset = window.innerHeight * 0.34;
    let active = targets[0];

    targets.forEach((item) => {
      const rect = item.target.getBoundingClientRect();
      if (rect.top <= offset) active = item;
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      active = targets[targets.length - 1];
    }

    links.forEach((link) => link.classList.remove("active"));
    if (active) active.link.classList.add("active");
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
    rootMargin: "0px 0px -60px 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
}

function setupTimelineProgress() {
  const timeline = document.querySelector(".timeline");
  const progress = document.getElementById("timelineProgress");

  if (!timeline || !progress) return;

  const update = () => {
    const rect = timeline.getBoundingClientRect();
    const value = (window.innerHeight - rect.top) / (rect.height + window.innerHeight);
    progress.style.height = `${Math.min(100, Math.max(0, value * 100))}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function setupTilt() {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const rotateX = ((50 - (y / 100) * 100) * 0.32).toFixed(2);
      const rotateY = (((x / 100) * 100 - 50) * 0.38).toFixed(2);

      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupMagneticButtons() {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".magnetic-btn").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

function setupProfileImage() {
  const image = document.getElementById("profileImage");
  const fallback = document.getElementById("profileFallback");

  const markLoaded = () => {
    image.classList.add("loaded");
    fallback.style.display = "none";
  };

  const markMissing = () => {
    image.style.display = "none";
    fallback.style.display = "grid";
  };

  image.addEventListener("load", markLoaded);
  image.addEventListener("error", markMissing);

  if (image.complete && image.naturalWidth > 0) {
    markLoaded();
  }
}

function setupProjectDetails() {
  const toggle = document.querySelector("[data-project-toggle]");
  const details = document.getElementById("projectDetails");

  if (!toggle || !details) return;

  toggle.addEventListener("click", () => {
    const open = details.classList.toggle("open");
    toggle.textContent = open ? "Hide Project Details" : "View Project Details";
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function setupExternalLinks() {
  const pills = [document.getElementById("linkedinPill"), document.getElementById("contactLinkedin")];

  if (CONFIG.linkedinUrl) {
    pills.forEach((link) => {
      link.href = CONFIG.linkedinUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    document.getElementById("linkedinLabel").textContent = "LinkedIn Profile";
  } else {
    document.getElementById("contactLinkedin").addEventListener("click", (event) => {
      event.preventDefault();
    });
    document.getElementById("linkedinLabel").textContent = "LinkedIn URL not configured";
  }

  if (CONFIG.projectGithubUrl) {
    const github = document.getElementById("projectGithub");
    github.href = CONFIG.projectGithubUrl;
    github.classList.remove("hidden");
  }
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const submitButton = form.querySelector('button[type="submit"]');

  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("error", isError);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (name.length < 2) {
      setStatus("Please enter your name.", true);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.", true);
      return;
    }

    if (subject.length < 4) {
      setStatus("Please enter a subject.", true);
      return;
    }

    if (message.length < 10) {
      setStatus("Please enter a message with at least 10 characters.", true);
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Preparing Message...";

    const payload = { name, email, subject, message };

    if (CONFIG.contactEndpoint) {
      try {
        const response = await fetch(CONFIG.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("Submission failed");

        setStatus("Message sent successfully. Thank you for reaching out!");
        form.reset();
      } catch (error) {
        setStatus("Message could not be sent. Please email me directly instead.", true);
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
      }
      return;
    }

    const mailSubject = encodeURIComponent(`Portfolio Message: ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${mailSubject}&body=${mailBody}`;
    setStatus("Opening your email app with the message prefilled.");
    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
  });
}

function setupBackToTop() {
  document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

function init() {
  splitHeroTitle();
  createParticles();
  setupNavbar();
  setupActiveNav();
  setupReveal();
  setupTimelineProgress();
  setupTilt();
  setupMagneticButtons();
  setupProfileImage();
  setupProjectDetails();
  setupExternalLinks();
  setupContactForm();
  setupBackToTop();
  startRoleRotator();
}

document.addEventListener("DOMContentLoaded", init);
