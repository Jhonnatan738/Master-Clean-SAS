document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const money = (n) => "$" + n.toLocaleString("es-CO");

  const slides = [
    {
      title: "Haz crecer tus sueños con espacios impecables",
      subtitle: "Confía en nosotros para cuidar cada detalle de tus lugares de trabajo",
      text: "Generamos ambientes limpios y agradables que inspiran creatividad y mejoran tu desempeño.",
      images: [
        "https://images.pexels.com/photos/9462626/pexels-photo-9462626.jpeg",
        "https://images.pexels.com/photos/9462614/pexels-photo-9462614.jpeg",
        "https://images.pexels.com/photos/9462737/pexels-photo-9462737.jpeg"
      ]
    },
    {
      title: "Calidad Garantizada para tu espacio",
      subtitle: "Profesionales dedicados a tu bienestar",
      text: "Ofrecemos soluciones de limpieza adaptadas a tus necesidades y a tu hogar.",
      images: [
        "https://images.pexels.com/photos/9462206/pexels-photo-9462206.jpeg",
        "https://images.pexels.com/photos/9462665/pexels-photo-9462665.jpeg",
        "https://images.pexels.com/photos/9462192/pexels-photo-9462192.jpeg"
      ]
    },
    {
      title: "Ambientes seguros y agradables",
      subtitle: "Nos adaptamos a tus necesidades",
      text: "Cuidamos cada detalle para brindar bienestar y confianza.",
      images: [
        "https://images.pexels.com/photos/9462614/pexels-photo-9462614.jpeg",
        "https://images.pexels.com/photos/6466489/pexels-photo-6466489.jpeg",
        "https://images.pexels.com/photos/6466478/pexels-photo-6466478.jpeg"
      ]
    }
  ];

  const productos = {
    "Paquete Básico": {
      precio: 90000,
      descripcion: "Limpieza general de áreas comunes, pisos, baños y cocina (4 horas de servicio)"
    },
    "Paquete Plus+": {
      precio: 150000,
      descripcion: "Incluye los servicios del paquete básico más limpieza profunda"
    },
    "Paquete Gold": {
      precio: 200000,
      descripcion: "Limpieza completa, detallada y profunda. Incluye todos los servicios del paquete plus+"
    }
  };

  const header = $("siteHeader");
  const burger = $("menuToggle");
  const mobileMenu = $("mobileMenu");

  function setMenu(open) {
    mobileMenu.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  burger.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("is-open")));
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest(".mobile-link")) setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!header.contains(e.target)) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setMenu(false);
  });

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["hero", "planes", "nosotros"].forEach((id) => sectionObserver.observe($(id)));

  const hero = $("hero");
  const heroImgs = [$("circleImg1"), $("circleImg2"), $("circleImg3")];
  let current = 0;
  let timer = null;

  slides.forEach((s) => s.images.forEach((src) => { new Image().src = src; }));

  function paint(i) {
    const s = slides[i];
    $("heroTitle").textContent = s.title;
    $("heroSubtitle").textContent = s.subtitle;
    $("heroText").textContent = s.text;
    heroImgs.forEach((img, k) => { img.src = s.images[k]; });
  }

  function goTo(i) {
    current = (i + slides.length) % slides.length;
    hero.classList.add("is-swapping");
    setTimeout(() => {
      paint(current);
      hero.classList.remove("is-swapping");
    }, 350);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(current + 1), 10000);
  }

  $("nextSlide").addEventListener("click", () => { goTo(current + 1); start(); });
  $("prevSlide").addEventListener("click", () => { goTo(current - 1); start(); });
  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", start);
  paint(0);
  start();

  const openStack = [];
  const payForm = $("payForm");
  let pendingPurchase = [];

  function openOverlay(id) {
    const el = $(id);
    if (!el) return;
    if (id === "cartModal") renderCart();
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (!openStack.includes(id)) openStack.push(id);
    document.body.classList.add("no-scroll");
  }

  function closeOverlay(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    const i = openStack.indexOf(id);
    if (i > -1) openStack.splice(i, 1);
    if (!openStack.length) document.body.classList.remove("no-scroll");
    if (id === "payModal") resetPayForm();
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      if (mobileMenu.contains(opener)) setMenu(false);
      openOverlay(opener.dataset.open);
      return;
    }
    const closer = e.target.closest("[data-close]");
    if (closer) {
      closeOverlay(closer.dataset.close);
      return;
    }
    const adder = e.target.closest("[data-add]");
    if (adder) addToCart(adder.dataset.add);
  });

  document.querySelectorAll(".overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay(overlay.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openStack.length) closeOverlay(openStack[openStack.length - 1]);
  });

  const toast = $("toast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  const cart = [];

  function renderCart() {
    const list = $("cartList");
    list.innerHTML = "";
    let total = 0;

    if (!cart.length) {
      const empty = document.createElement("li");
      empty.className = "cart-empty";
      empty.textContent = "El carrito está vacío.";
      list.appendChild(empty);
    }

    cart.forEach((name, idx) => {
      const p = productos[name];
      total += p.precio;
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `<label class="cart-label">
        <input type="checkbox" name="selectedCart" value="${idx}">
        <span><strong>${name}</strong><small>${p.descripcion}</small><b class="price">${money(p.precio)}</b></span>
      </label>`;
      list.appendChild(li);
    });

    $("cartTotal").textContent = money(total);
    $("cartMsg").textContent = "";
    document.querySelectorAll("[data-cart-qty]").forEach((el) => { el.textContent = cart.length; });
  }

  function bumpBadges() {
    document.querySelectorAll(".badge").forEach((badge) => {
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
    });
  }

  function addToCart(plan) {
    if (!productos[plan]) return;
    cart.push(plan);
    renderCart();
    bumpBadges();
    showToast(plan + " agregado al carrito");
  }

  const selectedIndexes = () =>
    Array.from(document.querySelectorAll("[name='selectedCart']:checked")).map((el) => Number(el.value));

  function removeItems(indexes) {
    [...indexes].sort((a, b) => b - a).forEach((i) => cart.splice(i, 1));
  }

  $("removeSelected").addEventListener("click", () => {
    const selected = selectedIndexes();
    if (!selected.length) {
      $("cartMsg").textContent = "Selecciona al menos un producto para eliminar.";
      return;
    }
    removeItems(selected);
    renderCart();
  });

  $("buySelected").addEventListener("click", () => {
    const selected = selectedIndexes();
    if (!selected.length) {
      $("cartMsg").textContent = "Selecciona al menos un producto para comprar.";
      return;
    }
    pendingPurchase = selected;
    const total = selected.reduce((sum, i) => sum + productos[cart[i]].precio, 0);
    $("payTotal").textContent = "Total a pagar: " + money(total);
    openOverlay("payModal");
  });

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  $("fecha").min = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0")
  ].join("-");

  function setError(fieldId, message) {
    $(fieldId).classList.toggle("input-error", Boolean(message));
    $(fieldId + "Error").textContent = message;
  }

  function resetPayForm() {
    payForm.reset();
    setError("email", "");
    setError("telefono", "");
    pendingPurchase = [];
  }

  function validatePay() {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("email").value.trim());
    const phoneOk = $("telefono").value.replace(/\D/g, "").length === 10;
    setError("email", emailOk ? "" : "El formato del correo no es válido. Verifícalo.");
    setError("telefono", phoneOk ? "" : "El teléfono debe tener 10 dígitos. Verifícalo.");
    return emailOk && phoneOk;
  }

  $("email").addEventListener("input", () => setError("email", ""));
  $("telefono").addEventListener("input", () => setError("telefono", ""));

  payForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validatePay()) return;
    removeItems(pendingPurchase);
    closeOverlay("payModal");
    closeOverlay("cartModal");
    renderCart();
    showToast("Redirigiendo a PSE…");
  });

  const track = $("sliderExp");
  const viewport = $("expViewport");
  const cards = track.children;
  let expIndex = 0;

  const expStep = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth);
  const expVisible = () => Math.max(1, Math.floor(viewport.clientWidth / expStep()));
  const expMax = () => Math.max(0, cards.length - expVisible());

  function moveExp() {
    expIndex = Math.min(expIndex, expMax());
    track.style.transform = `translateX(${-expIndex * expStep()}px)`;
  }

  $("prevExp").addEventListener("click", () => {
    expIndex = expIndex > 0 ? expIndex - 1 : expMax();
    moveExp();
  });
  $("nextExp").addEventListener("click", () => {
    expIndex = expIndex < expMax() ? expIndex + 1 : 0;
    moveExp();
  });
  window.addEventListener("resize", moveExp);
  moveExp();

  renderCart();
});