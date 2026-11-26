(function () {
  const cfg = window.DEPANNAGE_MAZ;
  if (!cfg) return;

  const phoneDisplay = cfg.phone;
  const phoneHref = cfg.phoneHref;
  const whatsappHref =
    "https://api.whatsapp.com/send?phone=" +
    cfg.whatsapp +
    "&text=" +
    encodeURIComponent("Bonjour, j'ai besoin d'un dépannage.");
  const mailto = "mailto:" + cfg.email;
  const fullAddress = [cfg.address.street, cfg.address.postalCode, cfg.address.city]
    .filter(Boolean)
    .join(", ");

  document.querySelectorAll("[data-phone]").forEach((el) => {
    if (el.hasAttribute("data-whatsapp")) return;
    if (el.tagName === "A") {
      el.href = phoneHref;
      if (!el.dataset.keepLabel) el.textContent = phoneDisplay;
    } else {
      el.textContent = phoneDisplay;
    }
  });

  document.querySelectorAll("[data-phone-href]").forEach((el) => {
    if (el.hasAttribute("data-whatsapp")) return;
    el.href = phoneHref;
  });

  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = whatsappHref;
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
    if (el.dataset.whatsappLabel === "number") {
      el.textContent = phoneDisplay;
    }
  });

  document.querySelectorAll("[data-email]").forEach((el) => {
    if (el.tagName === "A") {
      el.href = mailto;
      if (!el.dataset.keepLabel) el.textContent = cfg.email;
    } else {
      el.textContent = cfg.email;
    }
  });

  document.querySelectorAll("[data-hours]").forEach((el) => {
    el.textContent = cfg.hours;
  });

  document.querySelectorAll("[data-city]").forEach((el) => {
    el.textContent = cfg.address.city;
  });

  document.querySelectorAll("[data-address]").forEach((el) => {
    el.textContent = fullAddress;
  });

  document.querySelectorAll("[data-region]").forEach((el) => {
    el.textContent = cfg.address.region;
  });

  document.querySelectorAll("[data-tagline]").forEach((el) => {
    el.textContent = cfg.tagline;
  });

  const zoneList = document.querySelector("[data-zones]");
  if (zoneList && Array.isArray(cfg.zones)) {
    zoneList.innerHTML = cfg.zones.map((z) => "<li>" + escapeHtml(z) + "</li>").join("");
  }

  const serviceList = document.querySelector("[data-services]");
  if (serviceList && Array.isArray(cfg.services)) {
    serviceList.innerHTML = cfg.services
      .map(
        (s, i) =>
          '<article class="service-item" id="' +
          escapeAttr(s.id) +
          '">' +
          '<span class="service-num" aria-hidden="true">' +
          String(i + 1).padStart(2, "0") +
          "</span>" +
          "<div><h3>" +
          escapeHtml(s.title) +
          "</h3><p>" +
          escapeHtml(s.desc) +
          "</p></div></article>"
      )
      .join("");
  }

  // Contact form → mailto
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]') || {}).value || "";
      const phone = (form.querySelector('[name="phone"]') || {}).value || "";
      const message = (form.querySelector('[name="message"]') || {}).value || "";
      const subject = encodeURIComponent("Demande Dépannage Maz — " + name);
      const body = encodeURIComponent(
        "Nom : " + name + "\nTéléphone : " + phone + "\n\nMessage :\n" + message
      );
      window.location.href = "mailto:" + cfg.email + "?subject=" + subject + "&body=" + body;
    });
  }

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // JSON-LD LocalBusiness
  injectSchema(cfg);

  function injectSchema(c) {
    const existing = document.getElementById("schema-local");
    if (existing) existing.remove();
    const data = {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "AutomotiveBusiness"],
      name: c.name,
      image: c.siteUrl + "/assets/logo.png",
      url: c.siteUrl,
      telephone: c.phoneHref.replace("tel:", ""),
      email: c.email,
      description:
        c.name +
        " — " +
        c.tagline +
        ". Dépannage automobile, remorquage et assistance routière.",
      address: {
        "@type": "PostalAddress",
        streetAddress: c.address.street,
        addressLocality: c.address.city,
        postalCode: c.address.postalCode,
        addressRegion: c.address.region,
        addressCountry: c.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 49.140628,
        longitude: 2.274231,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      areaServed: c.zones,
      priceRange: "€€",
      sameAs: [c.siteUrl],
    };
    if (c.siret) data.taxID = c.siret;
    if (c.legalName) data.legalName = c.legalName;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "schema-local";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
