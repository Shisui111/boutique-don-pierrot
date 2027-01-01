const WHATSAPP_NUMBER = "24174119130";

const ADULT_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

function createClubVariants(slug, clubName, mainImage) {
  return [
    {
      id: `${slug}-dom`,
      modelName: `${clubName} - Tenue Domicile`,
      edition: "Domicile / Classique",
      sizes: ADULT_SIZES,
      status: "Disponible",
      image: mainImage
    },
    {
      id: `${slug}-ext`,
      modelName: `${clubName} - Tenue Extérieure`,
      edition: "Extérieur",
      sizes: ADULT_SIZES,
      status: "Disponible",
      image: `images/${slug}-ext.jpeg`
    },
    {
      id: `${slug}-vintage`,
      modelName: `${clubName} - Maillot Vintage`,
      edition: "Maillots vintage",
      sizes: ADULT_SIZES,
      status: "Disponible",
      image: `images/${slug}-vintage.jpeg`
    },
    {
      id: `${slug}-survet`,
      modelName: `${clubName} - Survêtement`,
      edition: "Survêtement",
      sizes: ADULT_SIZES,
      status: "Disponible",
      image: `images/${slug}-survet.jpeg`
    },
    {
      id: `${slug}-enfant`,
      modelName: `${clubName} - Maillot Enfant`,
      edition: "Maillot enfant",
      sizes: [],
      status: "Disponible",
      image: `images/${slug}-enfant.jpeg`
    }
  ];
}

const clubsData = [
  {
    id: "real",
    club: "Real Madrid",
    coverImage: "images/real.jpeg",
    variants: [
      ...createClubVariants("real", "Real Madrid", "images/real.jpeg"),
      {
        id: "real-third",
        modelName: "Real Madrid - 3e Tenue (Third)",
        edition: "Third",
        sizes: ADULT_SIZES,
        status: "Disponible",
        image: "images/real-third.jpeg"
      }
    ]
  },
  {
    id: "barca",
    club: "FC Barcelone",
    coverImage: "images/barca.jpeg",
    variants: createClubVariants("barca", "FC Barcelone", "images/barca.jpeg")
  },
  {
    id: "inter",
    club: "Inter Milan",
    coverImage: "images/inter.jpeg",
    variants: createClubVariants("inter", "Inter Milan", "images/inter.jpeg")
  },
  {
    id: "bayern",
    club: "Bayern Munich",
    coverImage: "images/bayern.jpeg",
    variants: createClubVariants("bayern", "Bayern Munich", "images/bayern.jpeg")
  },
  {
    id: "arsenal",
    club: "Arsenal",
    coverImage: "images/arsenal.jpeg",
    variants: createClubVariants("arsenal", "Arsenal", "images/arsenal.jpeg")
  },
  {
    id: "chelsea",
    club: "Chelsea",
    coverImage: "images/chelsea.jpeg",
    variants: createClubVariants("chelsea", "Chelsea", "images/chelsea.jpeg")
  },
  {
    id: "juventus",
    club: "Juventus",
    coverImage: "images/juventus.jpeg",
    variants: createClubVariants("juventus", "Juventus", "images/juventus.jpeg")
  },
  {
    id: "milan",
    club: "AC Milan",
    coverImage: "images/milan.jpeg",
    variants: createClubVariants("milan", "AC Milan", "images/milan.jpeg")
  },
  {
    id: "atletico",
    club: "Atlético de Madrid",
    coverImage: "images/atletico.jpeg",
    variants: createClubVariants("atletico", "Atlético de Madrid", "images/atletico.jpeg")
  },
  {
    id: "man-utd",
    club: "Manchester United",
    coverImage: "images/man-utd.jpeg",
    variants: createClubVariants("man-utd", "Manchester United", "images/man-utd.jpeg")
  },
  {
    id: "man-city",
    club: "Manchester City",
    coverImage: "images/man-city.jpeg",
    variants: createClubVariants("man-city", "Manchester City", "images/man-city.jpeg")
  },
  {
    id: "liverpool",
    club: "Liverpool",
    coverImage: "images/liverpool.jpeg",
    variants: createClubVariants("liverpool", "Liverpool", "images/liverpool.jpeg")
  },
  {
    id: "psg",
    club: "Paris Saint-Germain",
    coverImage: "images/psg.jpeg",
    variants: createClubVariants("psg", "Paris Saint-Germain", "images/psg.jpeg")
  }
];

const selectedSizes = {};
clubsData.forEach((clubObj) => {
  clubObj.variants.forEach((v) => {
    if (Array.isArray(v.sizes) && v.sizes.length > 0) {
      selectedSizes[v.id] = v.sizes[0];
    }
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

function buildWaUrl(clubName, variant, size) {
  const sizePart = size ? `, Taille ${size}` : "";
  const msg = encodeURIComponent(
    `Bonjour La boutique Mega Sport chez Don Pierro (Camp de Gaulle), je veux commander : ${variant.modelName} (${clubName}${sizePart}).`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function matchesStatusFilter(status) {
  return currentFilter === "Tous" || status === currentFilter;
}

function openLightbox(src, captionText) {
  if (!lightboxModal || !lightboxImg || !src) return;
  lightboxImg.src = src;
  lightboxImg.alt = captionText || "Aperçu";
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
    const totalCount = clubObj.variants.length;

    const card = document.createElement("article");
    card.className = "jersey-card";

    card.innerHTML = `
      <div class="card-visual">
        <img
          src="${clubObj.coverImage}"
          alt="${clubObj.club}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        >
        <div class="img-placeholder" style="display:none;">
          <strong>${clubObj.club}</strong>
          Photo attendue : ${clubObj.coverImage}
        </div>
        <span class="card-badge badge-dispo">
          ${totalCount} article(s)
        </span>
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <span class="club-tag">${clubObj.club}</span>
        </div>
        <h3 class="card-name">${clubObj.club}</h3>
        <span class="card-subtitle-edition">Maillots, vintage, survêtement &amp; enfant</span>
        <div class="card-cta">
          <button type="button" class="select-club-btn" data-club-id="${clubObj.id}">
            Voir les articles (${totalCount})
          </button>
        </div>
      </div>
    `;

    const imgEl = card.querySelector(".card-visual img");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (imgEl.style.display !== "none" && imgEl.getAttribute("src")) {
          openLightbox(imgEl.getAttribute("src"), `${clubObj.club} - Camp de Gaulle`);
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
  if (sectionTitle) sectionTitle.textContent = `Articles ${clubObj.club}`;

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
      variants.length === 1 ? "1 article affiché" : `${variants.length} articles affichés`;
  }

  grid.innerHTML = "";

  if (variants.length === 0) {
    grid.innerHTML = `<p class="empty-msg">Aucun article de ce club ne correspond à ce filtre.</p>`;
    return;
  }

  variants.forEach((variant) => {
    const hasSizes = Array.isArray(variant.sizes) && variant.sizes.length > 0;
    const activeSize = hasSizes ? (selectedSizes[variant.id] || variant.sizes[0]) : "";
    const waLink = buildWaUrl(clubObj.club, variant, activeSize);

    const sizeButtonsHtml = hasSizes
      ? variant.sizes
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
          .join("")
      : "";

    const sizeBlockHtml = hasSizes
      ? `
        <span class="sizes-label">Taille :</span>
        <div class="size-selector">${sizeButtonsHtml}</div>
      `
      : "";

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
        <span class="card-badge badge-dispo">
          Disponible
        </span>
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <span class="club-tag">${variant.edition}</span>
        </div>
        <h3 class="card-name">${variant.modelName}</h3>
        ${sizeBlockHtml}
        <div class="card-cta">
          <a
            href="${waLink}"
            target="_blank"
            class="wa-btn"
          >
            ${hasSizes ? `Commander (${activeSize}) sur WhatsApp` : "Commander sur WhatsApp"}
          </a>
        </div>
      </div>
    `;

    const imgEl = card.querySelector(".card-visual img");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (imgEl.style.display !== "none" && imgEl.getAttribute("src")) {
          openLightbox(imgEl.getAttribute("src"), `${variant.modelName} - Camp de Gaulle`);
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