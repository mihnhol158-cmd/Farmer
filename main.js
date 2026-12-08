/* =====================================================
   PAULVANTE - main.js
   ===================================================== */

/* ================= FARMS MODAL ================= */
const openFarmsBtn = document.getElementById("openFarmsModal");
const closeFarmsBtn = document.getElementById("closeFarmsModal");
const farmsModal = document.getElementById("farmsModal");
const closeTriggers = document.querySelectorAll("[data-close-modal]");

function openModal() {
    if (!farmsModal) return;
    farmsModal.classList.add("is-open");
    farmsModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!farmsModal) return;
    farmsModal.classList.remove("is-open");
    farmsModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (openFarmsBtn && farmsModal) {
    openFarmsBtn.addEventListener("click", openModal);
}

if (closeFarmsBtn) {
    closeFarmsBtn.addEventListener("click", closeModal);
}

if (farmsModal) {
    farmsModal.addEventListener("click", (event) => {
        if (event.target === farmsModal) closeModal();
    });
}

closeTriggers.forEach((link) => {
    link.addEventListener("click", closeModal);
});

/* ================= MOBILE MENU ================= */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setMenuState(isOpen) {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
}

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        setMenuState(!mainNav.classList.contains("is-open"));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", (event) => {
        if (
            mainNav.classList.contains("is-open") &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            setMenuState(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && mainNav.classList.contains("is-open")) {
            setMenuState(false);
        }
    });
}

/* ================= TEAM MODAL ================= */
const openTeamBtn = document.getElementById("openTeamModal");
const closeTeamBtn = document.getElementById("closeTeamModal");
const teamModal = document.getElementById("teamModal");
const teamContactBtn = document.getElementById("teamContactBtn");

function openTeamModal() {
    if (!teamModal) return;
    teamModal.classList.add("is-open");
    teamModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeTeamModal() {
    if (!teamModal) return;
    teamModal.classList.remove("is-open");
    teamModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

if (openTeamBtn) {
    openTeamBtn.addEventListener("click", (event) => {
        event.preventDefault();
        setMenuState(false);
        openTeamModal();
    });
}

if (closeTeamBtn) {
    closeTeamBtn.addEventListener("click", closeTeamModal);
}

if (teamModal) {
    teamModal.addEventListener("click", (event) => {
        if (event.target === teamModal) closeTeamModal();
    });
}

if (teamContactBtn) {
    teamContactBtn.addEventListener("click", closeTeamModal);
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuState(false);
        closeModal();
        closeTeamModal();
    }
});

/* ================= CONTACT FORM ================= */
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    let contactStatus = contactForm.querySelector(".form-feedback");
    if (!contactStatus) {
        contactStatus = document.createElement("p");
        contactStatus.className = "form-feedback";
        contactStatus.setAttribute("role", "status");
        contactStatus.setAttribute("aria-live", "polite");
        contactForm.appendChild(contactStatus);
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullNameInput = contactForm.querySelector("#full-name");
        const emailInput = contactForm.querySelector("#email-address");
        const topicSelect = contactForm.querySelector("#inquiry-type");
        const messageInput = contactForm.querySelector("#message");

        const fullName = fullNameInput ? fullNameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const topicLabel = topicSelect && topicSelect.selectedOptions[0]
            ? topicSelect.selectedOptions[0].textContent.trim()
            : "General Inquiry";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!fullName || !email || !message) {
            contactStatus.className = "form-feedback is-error";
            contactStatus.textContent = "សូមបំពេញ ឈ្មោះ អ៊ីមែល និងសារ ឱ្យបានគ្រប់គ្រាន់ជាមុនសិន។";
            return;
        }

        contactStatus.className = "form-feedback is-success";
        contactStatus.textContent =
            "អរគុណ " + fullName + "! សាររបស់អ្នក (" + topicLabel + ") ត្រូវបានទទួលរួចរាល់។ យើងនឹងឆ្លើយតបទៅ " + email + " ឆាប់ៗនេះ។";

        contactForm.reset();
    });
}

/* ================= NEWSLETTER FORM ================= */
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
    const footerNewsletterBox = newsletterForm.closest(".footer-newsletter") || newsletterForm.parentElement;
    let newsletterStatus = footerNewsletterBox
        ? footerNewsletterBox.querySelector(".newsletter-feedback")
        : null;

    if (!newsletterStatus && footerNewsletterBox) {
        newsletterStatus = document.createElement("p");
        newsletterStatus.className = "newsletter-feedback";
        newsletterStatus.setAttribute("role", "status");
        newsletterStatus.setAttribute("aria-live", "polite");
        footerNewsletterBox.appendChild(newsletterStatus);
    }

    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const subscriberEmail = emailInput ? emailInput.value.trim() : "";

        if (!newsletterStatus) return;

        if (!subscriberEmail) {
            newsletterStatus.className = "newsletter-feedback is-error";
            newsletterStatus.textContent = "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។";
            return;
        }

        newsletterStatus.className = "newsletter-feedback is-success";
        newsletterStatus.textContent =
            "បានចុះឈ្មោះទទួលព័ត៌មានរដូវកាល PAULVANTE សម្រាប់ " + subscriberEmail + " ដោយជោគជ័យ!";

        newsletterForm.reset();
    });
}

/* ================= SCROLL-SPY (active menu follows section) ================= */
const navLinks = document.querySelectorAll(".nav__link[href^='#']:not(.nav__link--mobile-contact)");
const spySections = ["about", "products", "sustainability", "blog"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

function updateActiveLink() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = "#";

    spySections.forEach((section) => {
        if (section.offsetTop <= y) current = "#" + section.id;
    });

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === "#team") return;
        link.classList.toggle("active", href === current);
    });
}

/* ================= BACK TO TOP ================= */
const topBtn = document.createElement("button");
topBtn.className = "back-to-top";
topBtn.type = "button";
topBtn.setAttribute("aria-label", "Back to top");
topBtn.textContent = "↑";
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    updateActiveLink();
    topBtn.classList.toggle("show", window.scrollY > 600);
}, { passive: true });

updateActiveLink();

/* ================= REVEAL ON SCROLL ================= */
const revealTargets = document.querySelectorAll(
    ".text-content, .grid-item, .stat-item, .tech-header, .tech-card, " +
    ".products-header, .product-card, .highlight-item, .blog-card, " +
    ".contact-info, .contact-form, .footer-top > div"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach((el) => observer.observe(el));
} else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
}

/* ================= VIDEO (YouTube, loads on click) ================= */
const videoFrame = document.getElementById("videoFrame");
const videoPlayBtn = document.getElementById("videoPlayBtn");

if (videoFrame && videoPlayBtn) {
    const youtubeId = videoFrame.dataset.youtubeId;

    videoPlayBtn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + youtubeId + "?autoplay=1&rel=0&modestbranding=1";
        iframe.title = "PAULVANTE video";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        videoFrame.appendChild(iframe);
        videoFrame.classList.add("is-playing");
    });
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle & Navigation Links
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav__link");

  function setMenuState(isOpen) {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", isOpen);
    mainNav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  }

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const isTeamTrigger = link.id === "openTeamModal";
      if (!isTeamTrigger) {
        navLinks.forEach((item) => item.classList.remove("active"));
        if (link.getAttribute("href") && !link.getAttribute("href").startsWith("#team")) {
          link.classList.add("active");
        }
      }
      if (window.innerWidth < 768) {
        setMenuState(false);
      }
      if (isTeamTrigger) {
        e.preventDefault();
        openModal(teamModal);
      }
    });
  });

  // 2. Modals (#farmsModal & #teamModal)
  const farmsModal = document.getElementById("farmsModal");
  const teamModal = document.getElementById("teamModal");
  const openFarmsModalBtn = document.getElementById("openFarmsModal");
  const openTeamModalBtn = document.getElementById("openTeamModal");
  const closeFarmsModalBtn = document.getElementById("closeFarmsModal");
  const closeTeamModalBtn = document.getElementById("closeTeamModal");
  const teamContactBtn = document.getElementById("teamContactBtn");

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("is-open", "open", "active");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("is-open", "open", "active");
    modalEl.setAttribute("aria-hidden", "true");
    const anyOpen =
      farmsModal?.classList.contains("is-open") ||
      teamModal?.classList.contains("is-open");
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  }

  openFarmsModalBtn?.addEventListener("click", () => openModal(farmsModal));
  closeFarmsModalBtn?.addEventListener("click", () => closeModal(farmsModal));
  closeTeamModalBtn?.addEventListener("click", () => closeModal(teamModal));

  // Close links inside farm modal (#contact, #sustainability, #harvest-guide)
  farmsModal?.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(farmsModal));
  });

  // Close team modal when clicking "Contact Our Team"
  teamContactBtn?.addEventListener("click", () => closeModal(teamModal));

  // Close when clicking backdrop outside modal box
  [farmsModal, teamModal].forEach((backdrop) => {
    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  // Close active modal or mobile menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (farmsModal?.classList.contains("is-open")) closeModal(farmsModal);
      if (teamModal?.classList.contains("is-open")) closeModal(teamModal);
      if (menuToggle?.getAttribute("aria-expanded") === "true") setMenuState(false);
    }
  });

  // 3. Video Play (#videoFrame & #videoPlayBtn -> YouTube kOS5RRrIyXc)
  const videoFrame = document.getElementById("videoFrame");
  const videoPlayBtn = document.getElementById("videoPlayBtn");

  videoPlayBtn?.addEventListener("click", () => {
    const youtubeId = videoFrame?.dataset.youtubeId || "kOS5RRrIyXc";
    if (!videoFrame) return;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;
    iframe.title = "PAULVANTE Sustainable Agriculture Story";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "0";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    videoFrame.replaceChildren(iframe);
  });

  // 4. Contact Form & Newsletter Confirmation Messages
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const statusBox = document.createElement("p");
    statusBox.className = "form-status-message";
    statusBox.setAttribute("role", "status");
    statusBox.setAttribute("aria-live", "polite");
    statusBox.style.marginTop = "12px";
    statusBox.style.fontWeight = "600";
    statusBox.style.color = "#15803d";
    contactForm.appendChild(statusBox);

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = contactForm.querySelector("#full-name");
      const topicSelect = contactForm.querySelector("#inquiry-type");
      const senderName = nameInput?.value.trim() || "អ្នក";
      const topicText =
        topicSelect?.selectedOptions?.[0]?.textContent?.trim() || "សំណួរទូទៅ";

      statusBox.textContent = `អរគុណ ${senderName} — សាររបស់អ្នកអំពី «${topicText}» ត្រូវបានទទួល និងកត់ត្រាទុករួចរាល់។`;
      contactForm.reset();
    });
  }

  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    const newsletterMsg = document.createElement("p");
    newsletterMsg.className = "newsletter-status";
    newsletterMsg.setAttribute("role", "status");
    newsletterMsg.setAttribute("aria-live", "polite");
    newsletterMsg.style.marginTop = "8px";
    newsletterMsg.style.fontSize = "0.9rem";
    newsletterMsg.style.color = "#b7f338";
    newsletterForm.appendChild(newsletterMsg);

    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const emailVal = emailInput?.value.trim() || "";
      newsletterMsg.textContent = `បានចុះឈ្មោះទទួលដំណឹងប្រមូលផលសម្រាប់ ${emailVal} រួចរាល់។`;
      newsletterForm.reset();
    });
  }
});

// 5. Product Category Filter (#products)
  const filterButtons = document.querySelectorAll(".product-filters .filter-btn");
  const productCards = document.querySelectorAll(".products-grid .product-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.dataset.filter || "all";

      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      productCards.forEach((card) => {
        const categoryText =
          card.querySelector(".product-category")?.textContent?.trim() || "";
        const shouldShow =
          selectedCategory === "all" || categoryText === selectedCategory;

        card.style.display = shouldShow ? "" : "none";
      });
    });
  });