const WHATSAPP_NUMBER = "24174119130";

const clubsData = [
  {
    id: "real",
    club: "Real Madrid",
    coverImage: "images/real.jpeg",
    variants: [
      {
        id: "real-blanc",
        modelName: "Real Madrid — Tenue Blanche",
        edition: "Domicile / Classique",
        price: 15000,
        sizes: ["S", "M", "L", "XL"],
        status: "Disponible",
        image: "images/real.jpeg"
      },
      {
        id: "real-noir",
        modelName: "Real Madrid — Tenue Noire",
        edition: "Édition Spéciale",
        price: 16000,
        sizes: ["M", "L", "XL"],
        status: "Disponible",
        image: "images/real-noir.jpg"
      },
      {
        id: "real-hs",
        modelName: "Real Madrid — Modèle Hors Série",
        edition: "Hors Série",
        price: 18000,
        sizes: ["M", "L"],
        status: "Indisponible",
        image: "images/real-hs.jpg"
      }
    ]
  },
  {
    id: "barca",
    club: "FC Barcelone",
    coverImage: "images/barca.jpg",
    variants: [
      {
        id: "barca-dom",
        modelName: "Barça — Tenue Principale",
        edition: "Domicile",
        price: 15000,
        sizes: ["S", "M", "L", "XL"],
        status: "Disponible",
        image: "images/barca.jpg"
      },
      {
        id: "barca-hs",
        modelName: "Barça — Édition Hors Série",
        edition: "Hors Série",
        price: 18000,
        sizes: ["M", "L", "XL"],
        status: "Disponible",
        image: "images/barca-hs.jpg"
      }
    ]
  },
  {
    id: "dortmund",
    club: "Borussia Dortmund",
    coverImage: "images/dortmund.jpg",
    variants: [
      {
        id: "bvb-dom",
        modelName: "Dortmund — Tenue Jaune & Noir",
        edition: "Domicile",
        price: 15000,
        sizes: ["M", "L", "XL"],
        status: "Disponible",
        image: "images/dortmund.jpg"
      },
      {
        id: "bvb-hs",
        modelName: "Dortmund — Modèle Hors Série",
        edition: "Hors Série",
        price: 17500,
        sizes: ["L", "XL"],
        status: "Disponible",
        image: "images/dortmund-hs.jpg"
      }
    ]
  },
  {
    id: "psg",
    club: "Paris Saint-Germain",
    coverImage: "images/psg.jpg",
    variants: [
      {
        id: "psg-dom",
        modelName: "Paris — Tenue Domicile",
        edition: "Domicile",
        price: 15000,
        sizes: ["S", "M", "L", "XL"],
        status: "Disponible",
        image: "images/psg.jpg"
      },
      {
        id: "psg-hs",
        modelName: "Paris — Édition Hors Série",
        edition: "Hors Série",
        price: 18000,
        sizes: ["S", "M", "L"],
        status: "Disponible",
        image: "images/psg-hs.jpg"
      }
    ]
  },
  {
    id: "chelsea",
    club: "Chelsea",
    coverImage: "images/chelsea.jpg",
    variants: [
      {
        id: "chelsea-dom",
        modelName: "Chelsea — Tenue Principale",
        edition: "Domicile",
        price: 15000,
        sizes: ["M", "L", "XL"],
        status: "Indisponible",
        image: "images/chelsea.jpg"
      }
    ]
  },
  {
    id: "liverpool",
    club: "Liverpool",
    coverImage: "images/liverpool.jpg",
    variants: [
      {
        id: "liv-dom",
        modelName: "Liverpool — Tenue Rouge",
        edition: "Domicile",
        price: 15000,
        sizes: ["S", "M", "L"],
        status: "Disponible",
        image: "images/liverpool.jpg"
      },
      {
        id: "liv-hs",
        modelName: "Liverpool — Modèle Hors Série",
        edition: "Hors Série",
        price: 17500,
        sizes: ["M", "L"],
        status: "Disponible",
        image: "images/liverpool-hs.jpg"
      }
    ]
  },
  {
    id: "arsenal",
    club: "Arsenal",
    coverImage: "images/arsenal.jpg",
    variants: [
      {
        id: "ars-dom",
        modelName: "Arsenal — Tenue Domicile",
        edition: "Domicile",
        price: 15000,
        sizes: ["M", "L", "XL"],
        status: "Disponible",
        image: "images/arsenal.jpg"
      }
    ]
  },
  {
    id: "inter",
    club: "Inter Milan",
    coverImage: "images/inter.jpg",
    variants: [
      {
        id: "inter-dom",
        modelName: "Inter — Tenue Principale",
        edition: "Domicile",
        price: 15000,
        sizes: ["M", "L"],
        status: "Indisponible",
        image: "images/inter.jpg"
      }
    ]
  },
  {
    id: "bayern",
    club: "Bayern Munich",
    coverImage: "images/bayern.jpg",
    variants: [
      {
        id: "bayern-dom",
        modelName: "Bayern — Tenue Domicile",
        edition: "Domicile",
        price: 15000,
        sizes: ["S", "M", "L", "XL"],
        status: "Disponible",
        image: "images/bayern.jpg"
      },
      {
        id: "bayern-hs",
        modelName: "Bayern — Modèle Hors Série",
        edition: "Hors Série",
        price: 18000,
        sizes: ["M", "L", "XL"],
        status: "Disponible",
        image: "images/bayern-hs.jpg"
      }
    ]
  }
];

const selectedSizes = {};
clubsData.forEach((clubObj) => {
  clubObj.variants.forEach((v) => {
    selectedSizes[v.id] = v.sizes[0] || "M";
  });
});

let selectedClubId = null;
let currentFilter = "Tous";
let currentSearch = "";

const grid = document.getElementById("catalogueGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-pill");
const resultCount = document.getElementById("resultCount");
const sectionTitle = document.getElementById("sectionTitle");
const clubBanner = document.getElementById("clubBanner");
const selectedClubTitle = document.getElementById("selectedClubTitle");
const backToClubsBtn = document.getElementById("backToClubsBtn");
const quickBackBtn = document.getElementById("quickBackBtn");
const clubCountStat = document.getElementById("clubCountStat");

const lightboxModal = document.getElementById("lightboxModal");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

if (clubCountStat) {
  clubCountStat.textContent = `${clubsData.length} Clubs`;
}

function formatFCFA(amount) {
  return Number(amount).toLocaleString("fr-FR") + " FCFA";
}

function buildWaUrl(clubName, variant, size) {
  const msg = encodeURIComponent(
    `Bonjour La boutique de Don Pierrot, je veux commander : ${variant.modelName} (${clubName}, Taille ${size}) à ${formatFCFA(variant.price)}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function matchesStatusFilter(status) {
  return currentFilter === "Tous" || status === currentFilter;
}

function openLightbox(src, captionText) {
  if (!lightboxModal || !lightboxImg || !src) return;
  lightboxImg.src = src;
  lightboxImg.alt = captionText || "Aperçu du maillot";
  if (lightboxCaption) {
    lightboxCaption.textContent = captionText || "";
  }
  lightboxModal.classList.remove("hidden");
  lightboxModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightboxModal || !lightboxImg) return;
  lightboxModal.classList.add("hidden");
  lightboxModal.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

function goBackToAllClubs() {
  selectedClubId = null;
  renderView();
}

function renderClubsOverview() {
  if (clubBanner) clubBanner.classList.add("hidden");
  if (quickBackBtn) quickBackBtn.classList.add("hidden");
  if (sectionTitle) sectionTitle.textContent = "Clubs à l'affiche";

  const q = currentSearch.toLowerCase();

  const visibleClubs = clubsData.filter((clubObj) => {
    const clubMatchText =
      clubObj.club.toLowerCase().includes(q) ||
      clubObj.variants.some(
        (v) =>
          v.modelName.toLowerCase().includes(q) ||
          v.edition.toLowerCase().includes(q)
      );

    const hasMatchingVariant = clubObj.variants.some(
      (v) =>
        matchesStatusFilter(v.status) &&
        (!q ||
          clubObj.club.toLowerCase().includes(q) ||
          v.modelName.toLowerCase().includes(q) ||
          v.edition.toLowerCase().includes(q))
    );

    return clubMatchText && hasMatchingVariant;
  });

  if (resultCount) {
    resultCount.textContent =
      visibleClubs.length === 1 ? "1 club affiché" : `${visibleClubs.length} clubs affichés`;
  }

  grid.innerHTML = "";

  if (visibleClubs.length === 0) {
    grid.innerHTML = `<p class="empty-msg">Aucun club ou modèle ne correspond à ta recherche.</p>`;
    return;
  }

  visibleClubs.forEach((clubObj) => {
    const availableCount = clubObj.variants.filter((v) => v.status === "Disponible").length;
    const totalCount = clubObj.variants.length;
    const minPrice = Math.min(...clubObj.variants.map((v) => v.price));
    const hasAnyAvailable = availableCount > 0;

    const card = document.createElement("article");
    card.className = "jersey-card";

    card.innerHTML = `
      <div class="card-visual">
        <img
          src="${clubObj.coverImage}"
          alt="Maillots ${clubObj.club}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        >
        <div class="img-placeholder" style="display:none;">
          <strong>${clubObj.club}</strong>
          Photo attendue : ${clubObj.coverImage}
        </div>
        <span class="card-badge ${hasAnyAvailable ? "badge-dispo" : "badge-indispo"}">
          ${hasAnyAvailable ? `${availableCount} dispo / ${totalCount} modèle(s)` : "Article indisponible"}
        </span>
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <span class="club-tag">${clubObj.club}</span>
          <span class="card-price">Dès ${formatFCFA(minPrice)}</span>
        </div>
        <h3 class="card-name">${clubObj.club}</h3>
        <span class="card-subtitle-edition">${totalCount} maillot(s) au catalogue</span>
        <div class="card-cta">
          <button type="button" class="select-club-btn" data-club-id="${clubObj.id}">
            Voir les maillots (${totalCount})
          </button>
        </div>
      </div>
    `;

    const imgEl = card.querySelector(".card-visual img");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (imgEl.style.display !== "none" && imgEl.getAttribute("src")) {
          openLightbox(imgEl.getAttribute("src"), `${clubObj.club} — Dès ${formatFCFA(minPrice)}`);
        }
      });
    }

    grid.appendChild(card);
  });

  document.querySelectorAll(".select-club-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedClubId = btn.dataset.clubId;
      renderView();
      const bar = document.querySelector(".controls-bar");
      if (bar) {
        window.scrollTo({ top: bar.offsetTop, behavior: "smooth" });
      }
    });
  });
}

function renderClubVariants() {
  const clubObj = clubsData.find((c) => c.id === selectedClubId);
  if (!clubObj) {
    selectedClubId = null;
    renderClubsOverview();
    return;
  }

  if (clubBanner) clubBanner.classList.remove("hidden");
  if (quickBackBtn) quickBackBtn.classList.remove("hidden");
  if (selectedClubTitle) selectedClubTitle.textContent = clubObj.club;
  if (sectionTitle) sectionTitle.textContent = `Maillots ${clubObj.club}`;

  const q = currentSearch.toLowerCase();
  const variants = clubObj.variants.filter((v) => {
    const okStatus = matchesStatusFilter(v.status);
    const okText =
      !q ||
      v.modelName.toLowerCase().includes(q) ||
      v.edition.toLowerCase().includes(q) ||
      clubObj.club.toLowerCase().includes(q);
    return okStatus && okText;
  });

  if (resultCount) {
    resultCount.textContent =
      variants.length === 1 ? "1 maillot affiché" : `${variants.length} maillots affichés`;
  }

  grid.innerHTML = "";

  if (variants.length === 0) {
    grid.innerHTML = `<p class="empty-msg">Aucun maillot de ce club ne correspond à ce filtre.</p>`;
    return;
  }

  variants.forEach((variant) => {
    const isAvailable = variant.status === "Disponible";
    const statusText = isAvailable ? "Disponible" : "Article indisponible";
    const activeSize = selectedSizes[variant.id] || variant.sizes[0] || "M";
    const waLink = buildWaUrl(clubObj.club, variant, activeSize);

    const sizeButtonsHtml = variant.sizes
      .map(
        (sz) => `
        <button
          type="button"
          class="size-btn ${sz === activeSize ? "selected" : ""}"
          data-variant-id="${variant.id}"
          data-size="${sz}"
        >${sz}</button>
      `
      )
      .join("");

    const card = document.createElement("article");
    card.className = "jersey-card";

    card.innerHTML = `
      <div class="card-visual">
        <img
          src="${variant.image}"
          alt="${variant.modelName}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        >
        <div class="img-placeholder" style="display:none;">
          <strong>${variant.modelName}</strong>
          Photo attendue : ${variant.image}
        </div>
        <span class="card-badge ${isAvailable ? "badge-dispo" : "badge-indispo"}">
          ${statusText}
        </span>
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <span class="club-tag">${variant.edition}</span>
          <span class="card-price">${formatFCFA(variant.price)}</span>
        </div>
        <h3 class="card-name">${variant.modelName}</h3>
        <span class="sizes-label">Taille :</span>
        <div class="size-selector">${sizeButtonsHtml}</div>
        <div class="card-cta">
          <a
            href="${isAvailable ? waLink : "#"}"
            target="${isAvailable ? "_blank" : "_self"}"
            class="wa-btn ${isAvailable ? "" : "disabled"}"
          >
            ${isAvailable ? `Commander (${activeSize}) sur WhatsApp` : "Article indisponible"}
          </a>
        </div>
      </div>
    `;

    const imgEl = card.querySelector(".card-visual img");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (imgEl.style.display !== "none" && imgEl.getAttribute("src")) {
          openLightbox(imgEl.getAttribute("src"), `${variant.modelName} — ${formatFCFA(variant.price)}`);
        }
      });
    }

    grid.appendChild(card);
  });

  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSizes[btn.dataset.variantId] = btn.dataset.size;
      renderClubVariants();
    });
  });
}

function renderView() {
  try {
    if (selectedClubId) {
      renderClubVariants();
    } else {
      renderClubsOverview();
    }
  } catch (err) {
    if (grid) {
      grid.innerHTML = `<p class="empty-msg">Erreur d'affichage : ${err.message}</p>`;
    }
  }
}

if (backToClubsBtn) {
  backToClubsBtn.addEventListener("click", goBackToAllClubs);
}

if (quickBackBtn) {
  quickBackBtn.addEventListener("click", goBackToAllClubs);
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim();
    renderView();
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderView();
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxBackdrop) {
  lightboxBackdrop.addEventListener("click", closeLightbox);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightboxModal && !lightboxModal.classList.contains("hidden")) {
    closeLightbox();
  }
});

renderView();