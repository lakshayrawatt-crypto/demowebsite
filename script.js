// =========================================================
// Kimadi Stays — script.js
// Vanilla JavaScript: booking, filters, modal, toast, nav
// =========================================================

(function () {
  'use strict';

  /* -------------------------------------------------------
     HELPERS
  ------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  function formatDate(d) {
    return d.toISOString().split('T')[0];
  }

  function addDays(d, n) {
    const r = new Date(d);
    r.setDate(r.getDate() + n);
    return r;
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
  }

  /* -------------------------------------------------------
     DATE DEFAULTS  — tomorrow & day-after-tomorrow
  ------------------------------------------------------- */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = addDays(today, 1);
  const dayAfter = addDays(today, 2);

  const checkinInput  = $('#checkin');
  const checkoutInput = $('#checkout');

  if (checkinInput && checkoutInput) {
    checkinInput.value  = formatDate(tomorrow);
    checkoutInput.value = formatDate(dayAfter);
    checkinInput.min    = formatDate(tomorrow);
    checkoutInput.min   = formatDate(dayAfter);

    checkinInput.addEventListener('change', function () {
      const ci = new Date(this.value);
      const minCo = addDays(ci, 1);
      checkoutInput.min = formatDate(minCo);
      if (new Date(checkoutInput.value) <= ci) {
        checkoutInput.value = formatDate(minCo);
      }
    });
  }

  /* -------------------------------------------------------
     BOOKING FORM SUBMIT
  ------------------------------------------------------- */
  const bookingForm = $('#bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const dest = $('#destination').value.trim() || 'your destination';
      showToast(`✈️ Demo only — no real booking for ${dest}. Kimadi Stays is fictional.`);
    });
  }

  /* -------------------------------------------------------
     HAMBURGER / MOBILE NAV
  ------------------------------------------------------- */
  const hamburger  = $('#hamburger');
  const mobileNav  = $('#mobileNav');
  const mobileNavOverlay = mobileNav;

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = this.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      this.setAttribute('aria-expanded', isOpen);
    });

    // Close on overlay click (outside panel)
    mobileNav.addEventListener('click', function (e) {
      if (e.target === this) closeMobileNav();
    });

    // Close on nav link click
    $$('.mobile-nav-panel a').forEach(a => {
      a.addEventListener('click', closeMobileNav);
    });

    function closeMobileNav() {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    }
  }

  /* -------------------------------------------------------
     SHARE BUTTON
  ------------------------------------------------------- */
  const shareBtn = $('#shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async function () {
      const data = {
        title: 'Kimadi Stays — Breakfast Inclusive Rate',
        url: window.location.href
      };
      if (navigator.share) {
        try { await navigator.share(data); } catch (_) {}
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast('🔗 Link copied to clipboard!');
      }
    });
  }

  /* -------------------------------------------------------
     TERMS & CONDITIONS ACCORDION
  ------------------------------------------------------- */
  const termsToggle = $('#termsToggle');
  const termsBody   = $('#termsBody');

  if (termsToggle && termsBody) {
    termsToggle.addEventListener('click', function () {
      const isOpen = termsBody.classList.toggle('open');
      termsToggle.classList.toggle('open', isOpen);
      termsToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  /* -------------------------------------------------------
     RESORT DATA
  ------------------------------------------------------- */
  const resorts = [
    {
      id: 1,
      name: 'Kimadi Paradiso Goa',
      location: 'Goa',
      region: 'West India',
      img: 'images/goa-resort.jpg',
      alt: 'Tropical resort by the sea in Goa with palm trees',
      desc: 'Sun-drenched beachfront villa nestled between swaying palms and the turquoise Arabian Sea.',
      fullDesc: `Perched along a pristine stretch of North Goa's coastline, Kimadi Paradiso Goa is a sanctuary of unhurried elegance. Whitewashed villas with terracotta roofs cascade down to a private beach, where golden sands meet the gentle lapping of the Arabian Sea. Mornings begin with a lavish breakfast on your private terrace; evenings dissolve into spectacular sunsets over the horizon. With two infinity pools, a Balinese-inspired spa, and farm-to-table dining, every detail is curated for the discerning traveller.`,
      price: '₹24,500',
      priceNote: 'per night, incl. breakfast',
      features: ['Private Beach', 'Infinity Pool', 'Ayurveda Spa', 'Farm-to-Table Dining', 'Water Sports', 'Yoga Pavilion']
    },
    {
      id: 2,
      name: 'Kimadi Haveli Jaipur',
      location: 'Jaipur',
      region: 'Rajasthan',
      img: 'images/jaipur-resort.jpg',
      alt: 'Heritage haveli resort in Jaipur with ornate pink stone architecture',
      desc: "A restored 19th-century haveli reimagined as a luxury retreat in the Pink City's royal heartland.",
      fullDesc: `Step into the opulence of Rajputana royalty at Kimadi Haveli Jaipur, a meticulously restored 19th-century merchant mansion in the heart of the Pink City. Hand-painted frescoes, latticework jharokhas, and carved sandstone columns speak of a glorious past, while every modern luxury has been seamlessly woven into the fabric of this heritage jewel. Dine by lamplight in a regal courtyard, sip sundowners on rooftop terraces overlooking Nahargarh Fort, and awaken each morning to the aroma of freshly prepared Rajasthani delicacies.`,
      price: '₹19,800',
      priceNote: 'per night, incl. breakfast',
      features: ['Heritage Property', 'Rooftop Dining', 'Courtyard Pool', 'Rajasthani Cuisine', 'Cultural Evenings', 'Concierge']
    },
    {
      id: 3,
      name: 'Kimadi Lake Palace Udaipur',
      location: 'Udaipur',
      region: 'Rajasthan',
      img: 'images/udaipur-resort.jpg',
      alt: 'Lakeside palace resort in Udaipur with panoramic water views',
      desc: 'Floating serenity on Lake Pichola — an island retreat where every view is a painted masterpiece.',
      fullDesc: `Kimadi Lake Palace Udaipur rises from the shimmering waters of Lake Pichola like a mirage of marble and time. Each suite frames a postcard view of the City Palace or the Aravalli Hills, reflected in the lake at dawn. The resort is accessible only by a private boat, lending it an air of exclusive, timeless seclusion. Dine at the floating terrace restaurant as the ghats glow amber in the dusk; unwind with a signature Mewar massage in the floating spa. Romance, here, is not an amenity — it is the air itself.`,
      price: '₹32,000',
      priceNote: 'per night, incl. breakfast',
      features: ['Lake-Front Suites', 'Private Boat Transfer', 'Floating Spa', 'Lake Dining', 'Sunset Cruises', 'Butler Service']
    },
    {
      id: 4,
      name: 'Kimadi Backwater Retreat Kerala',
      location: 'Kerala',
      region: 'South India',
      img: 'images/kerala-resort.jpg',
      alt: 'Tropical backwater resort in Kerala with waterways and lush greenery',
      desc: 'An intimate retreat on the Kerala backwaters, where kettuvallams glide past your verandah at dawn.',
      fullDesc: `Hidden within a coconut grove on the banks of Vembanad Lake, Kimadi Backwater Retreat Kerala offers an immersive encounter with God's Own Country. Private villa clusters with over-water decks overlook languid waterways where traditional kettuvallams drift by carrying spices and smiles. Savour a traditional Kerala sadhya prepared by local cooks, indulge in a renowned Panchakarma wellness programme, and fall asleep to the chorus of cicadas and lapping water. Nature, here, is an ever-present and generous host.`,
      price: '₹22,000',
      priceNote: 'per night, incl. breakfast',
      features: ['Backwater Villas', 'Houseboat Experience', 'Panchakarma Spa', 'Kerala Cuisine', 'Bird Watching', 'Canoe Tours']
    },
    {
      id: 5,
      name: 'Kimadi Mist Estate Coorg',
      location: 'Coorg',
      region: 'Karnataka',
      img: 'images/coorg-resort.jpg',
      alt: 'Misty coffee plantation estate resort in Coorg surrounded by lush hills',
      desc: 'Deep in fragrant coffee and spice estates, where morning mist curls through forest canopies.',
      fullDesc: `Kimadi Mist Estate Coorg is a highland sanctuary cradled within 60 acres of working coffee and pepper plantations in Kodagu. Colonial-era planter's bungalows, restored with contemporary comforts, open onto sweeping views of mist-shrouded valleys and the Brahmagiri hills. Walk the estate at dawn with the resident naturalist, learning the alchemy of single-origin coffee. By evening, gather around a firepit while the chef plates an intimate dinner of Kodava delicacies — pandi curry, bamboo shoot preparations, and locally foraged greens. The air itself is an experience: crisp, earthy, alive.`,
      price: '₹17,500',
      priceNote: 'per night, incl. breakfast',
      features: ['Coffee Estate', 'Plantation Walks', 'Naturalist Guide', 'Firepit Evenings', 'Kodava Cuisine', 'Valley Views']
    },
    {
      id: 6,
      name: 'Kimadi River Camp Rishikesh',
      location: 'Rishikesh',
      region: 'Uttarakhand',
      img: 'images/rishikesh-resort.jpg',
      alt: 'Himalayan river camp resort in Rishikesh with mountain backdrops',
      desc: 'Beside the sacred Ganges, where the Himalayas preside and adventure meets contemplative stillness.',
      fullDesc: `Kimadi River Camp Rishikesh occupies a privileged position on the east bank of the Ganges, offering unimpeded views of the river and the great green amphitheatre of the foothills. Luxury tented villas — each with a private deck, rain shower, and hand-crafted furniture — look directly onto the river below. Begin mornings with a guided pranayama session on the ghat; spend afternoons white-water rafting through the boulder-strewn rapids of the upper Ganges. Evenings settle into reverent quiet as the ganga aarti drifts across the water. Wellness of body and spirit is the camp's enduring promise.`,
      price: '₹14,500',
      priceNote: 'per night, incl. breakfast',
      features: ['Ganga Views', 'Yoga & Pranayama', 'Rafting Expeditions', 'Meditation Retreats', 'Bonfire Evenings', 'Himalayan Trekking']
    },
    {
      id: 7,
      name: 'Kimadi Cedar Lodge Shimla',
      location: 'Shimla',
      region: 'Himachal Pradesh',
      img: 'images/shimla-resort.jpg',
      alt: 'Cedar wood lodge resort in Shimla with snowy mountain views',
      desc: 'A storied hill station lodge wrapped in cedar and pine, with panoramas of eternal Himalayan snowfields.',
      fullDesc: `Kimadi Cedar Lodge Shimla is a character-rich retreat perched at 2,100 metres on a ridge above the former summer capital of British India. The lodge's architecture honours its colonial heritage — wide verandahs, pitched tin roofs, and burnished oak interiors — while every room frames a mesmerising panorama of snow-streaked peaks and deodar forests. Afternoons invite long walks through the quiet forest estate or leisurely games of croquet on the lawn. Evenings are for whisky by the stone fireplace, storytelling, and four-course candlelit dinners crafted from local mountain produce. Snow, silence, and splendour — Shimla at its finest.`,
      price: '₹16,200',
      priceNote: 'per night, incl. breakfast',
      features: ['Mountain Views', 'Heritage Architecture', 'Forest Walks', 'Fireplace Suites', 'Mountain Cuisine', 'Library Lounge']
    },
    {
      id: 8,
      name: 'Kimadi Coral Cove Andamans',
      location: 'Andamans',
      region: 'Andaman & Nicobar',
      img: 'images/andamans-resort.jpg',
      alt: 'Tropical coral cove beach resort in the Andaman Islands with turquoise water',
      desc: 'An island idyll on the edge of the world, ringed by pristine coral reefs and impossibly blue waters.',
      fullDesc: `Kimadi Coral Cove Andamans is an exclusive eco-resort on a privately managed stretch of Havelock Island, surrounded by some of Asia's most pristine coral ecosystems. Just 28 villa suites — each elevated above the beach on stilts — ensure a genuinely intimate experience with the reef below. The house reef is accessible by a short swim; the resort's resident marine biologist leads daily snorkelling and conservation dives. Evenings bring bioluminescent tides glowing in the dark sea. At Kimadi Coral Cove, the boundary between luxury and wilderness dissolves entirely, leaving only wonder.`,
      price: '₹28,000',
      priceNote: 'per night, incl. breakfast',
      features: ['Private Beach', 'Over-Water Villas', 'Marine Biology Dives', 'Coral Snorkelling', 'Bioluminescent Tides', 'Eco Certification']
    }
  ];

  /* -------------------------------------------------------
     RENDER RESORT CARDS
  ------------------------------------------------------- */
  const resortGrid = $('#resortGrid');

  function renderResorts(list) {
    if (!resortGrid) return;
    if (list.length === 0) {
      resortGrid.innerHTML = `<div class="no-results">
        <p>No resorts found matching your search. Try a different location or keyword.</p>
      </div>`;
      return;
    }
    resortGrid.innerHTML = list.map(r => `
      <article class="resort-card" data-id="${r.id}" data-location="${r.location}">
        <div class="resort-card-img">
          <img src="${r.img}" alt="${r.alt}" loading="lazy">
          <span class="resort-location-tag">${r.location}</span>
        </div>
        <div class="resort-card-body">
          <h3 class="resort-card-name">${r.name}</h3>
          <p class="resort-card-loc">
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none" style="display:inline;vertical-align:middle;margin-right:4px;" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 0C2.79 0 1 1.79 1 4c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4zm0 5.5A1.5 1.5 0 1 1 5 2.5a1.5 1.5 0 0 1 0 3z" fill="currentColor"/>
            </svg>
            ${r.region}
          </p>
          <p class="resort-card-desc">${r.desc}</p>
          <div class="resort-card-footer">
            <div class="resort-price">
              <span class="price-label">Starting from</span>
              <span class="price-amount">${r.price}</span>
              <span class="price-night">${r.priceNote}</span>
            </div>
            <button class="btn-view" data-id="${r.id}">View details</button>
          </div>
        </div>
      </article>
    `).join('');

    // Attach view-details listeners
    $$('.btn-view').forEach(btn => {
      btn.addEventListener('click', () => openModal(parseInt(btn.dataset.id)));
    });
  }

  renderResorts(resorts);

  /* -------------------------------------------------------
     RESORT SEARCH & FILTER
  ------------------------------------------------------- */
  const searchInput  = $('#resortSearch');
  const filterBtns   = $$('.filter-btn');

  let activeFilter = 'All';

  function applyFilters() {
    const q = (searchInput ? searchInput.value.toLowerCase() : '');
    const filtered = resorts.filter(r => {
      const matchLoc = activeFilter === 'All' || r.location === activeFilter;
      const matchQ   = !q || r.name.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.region.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
      return matchLoc && matchQ;
    });
    renderResorts(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      activeFilter = this.dataset.filter;
      applyFilters();
    });
  });

  /* -------------------------------------------------------
     MODAL
  ------------------------------------------------------- */
  const modalOverlay = $('#modalOverlay');
  const modalImg     = $('#modalImg');
  const modalLoc     = $('#modalLoc');
  const modalName    = $('#modalName');
  const modalDesc    = $('#modalDesc');
  const modalFeatures= $('#modalFeatures');
  const modalPrice   = $('#modalPrice');
  const modalNote    = $('#modalNote');

  function openModal(id) {
    const r = resorts.find(x => x.id === id);
    if (!r || !modalOverlay) return;

    modalImg.src = r.img;
    modalImg.alt = r.alt;
    modalLoc.textContent = `${r.location} · ${r.region}`;
    modalName.textContent = r.name;
    modalDesc.textContent = r.fullDesc;
    modalFeatures.innerHTML = r.features.map(f => `<span class="modal-feature">${f}</span>`).join('');
    modalPrice.textContent = r.price;
    modalNote.textContent = r.priceNote;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalOverlay.focus();
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalOverlay) {
    // Close on overlay click
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
    // Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  // Close buttons
  $$('[data-action="close-modal"]').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  // Modal book button
  const modalBookBtn = $('#modalBookBtn');
  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', function () {
      closeModal();
      showToast('✈️ Demo only — no real bookings. Kimadi Stays is fictional.');
    });
  }

  /* -------------------------------------------------------
     NEWSLETTER FORM
  ------------------------------------------------------- */
  const newsletterForm = $('#newsletterForm');
  const newsletterMsg  = $('#newsletterMsg');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      if (newsletterMsg) {
        newsletterMsg.textContent = `✓ Thank you! (Demo only — no data stored. We will not contact ${email}.)`;
      }
      this.reset();
    });
  }

  /* -------------------------------------------------------
     SMOOTH SCROLL for in-page links
  ------------------------------------------------------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = $(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
