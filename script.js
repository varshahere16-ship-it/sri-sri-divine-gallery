// Bootstrap handles the responsive navigation and FAQ accordion.
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal: elements animate once as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Active navigation indicator follows the current section.
  const sectionLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');
  const sections = [...sectionLinks]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Close Bootstrap mobile menu after selecting a destination.
  const navCollapse = document.getElementById("mainNav");
  sectionLinks.forEach(link => link.addEventListener("click", () => {
    if (window.innerWidth < 1200 && navCollapse?.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  }));

  // Nadi Pariksha pre-registration opens a WhatsApp message with entered details.
  const form = document.getElementById("registration-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Namaste Shri Shri Divine Gallery,",
      "I would like to pre-register for Nadi Pariksha.",
      "",
      `Patient name: ${data.get("patient")}`,
      `Phone / WhatsApp: ${data.get("phone")}`,
      `Preferred time slot: ${data.get("slot")}`,
      `Wellness focus: ${data.get("focus")}`,
      "",
      "Please share the upcoming camp dates and registration details."
    ].join("\n");
    const status = document.getElementById("form-status");
    if (status) status.textContent = "Opening WhatsApp with your enquiry…";
    window.open(`https://wa.me/917294169159?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
});