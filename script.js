(function() {
  'use strict';

  const video = document.getElementById('mainVideo');
  const progressBar = document.getElementById('progressBar');
  const navbar = document.getElementById('navbar');
  const scrollIndicator = document.getElementById('scrollIndicator');
  const sections = document.querySelectorAll('.section-content');
  const scrollContainer = document.getElementById('scrollContainer');
  const languageToggle = document.getElementById('languageToggle');
  const mobileLanguageToggle = document.getElementById('mobileLanguageToggle');

  const translations = {
    en: {
      navServices: 'Services', navExperience: 'Experience', navContact: 'Contact', book: 'Book Now',
      close: 'Close', scroll: 'Scroll to explore', heroEyebrow: 'SKINCARE / AESTHETICS / RITUAL',
      heroTitle: 'Skin,<br />Thoughtfully Cared For.',
      heroDescription: 'Personalized skin treatments and quiet rituals for feeling at home in your skin.',
      heroBook: 'Book Your Experience', heroExplore: 'Explore Services', servicesEyebrow: '01 — SERVICES',
      servicesTitle: 'Rituals for<br />Your Skin.',
      servicesDescription: 'Intentional treatments that meet your skin where it is and help it feel its best.',
      experienceEyebrow: '02 — THE EXPERIENCE', experienceTitle: 'Care You<br />Can Feel.',
      experienceDescription: 'Every appointment begins with listening, thoughtful touch, and a plan made for you. We combine advanced techniques with a calming ritual and visible results, creating a treatment experience that feels intentional, restorative, and beautifully effective from the very first moment.',
      contactEyebrow: "03 — LET'S CONNECT", contactTitle: 'Your Skin Story<br />Starts Here.',
      contactDescription: 'Tell us what your skin needs. We will create a considered ritual around it.',
      contact: 'Contact Us', personalized: 'Personalized', intentional: 'Intentional', elevated: 'Elevated',
      skincare: 'SKINCARE', skincareDescription: 'Personalized treatments and skincare rituals.', aesthetics: 'AESTHETICS',
      aestheticsDescription: 'Modern aesthetic experiences focused on natural results.', beauty: 'BEAUTY',
      beautyDescription: 'Curated beauty services and products.', selfCare: 'SELF-CARE',
      selfCareDescription: 'Intentional experiences designed to help you slow down and reconnect.'
      , productEyebrow: 'THE STUDIO EDIT', productTitle: 'Chosen for<br /><em>your ritual.</em>',
      productDescription: 'A considered edit of daily essentials selected to support healthy, luminous skin between appointments.',
      cleanserType: 'Cleanse', cleanserName: 'The Comfort Cleanser',
      cleanserDescription: 'A soft, milky cleanse that removes the day without leaving skin feeling tight.',
      serumType: 'Treat', serumName: 'The Renewal Serum',
      serumDescription: 'A concentrated daily ritual for a smoother, calmer, more even-looking complexion.',
      spfType: 'Protect', spfName: 'The Daily Veil SPF 50',
      spfDescription: 'Weightless daily protection with a sheer finish that leaves skin comfortable and bright.', shop: 'Discover product'
    },
    es: {
      navServices: 'Tratamientos', navExperience: 'Experiencia', navContact: 'Contacto', book: 'Reservar',
      close: 'Cerrar', scroll: 'Desliza para explorar', heroEyebrow: 'CUIDADO DE LA PIEL / ESTÉTICA / RITUAL',
      heroTitle: 'Piel,<br />Cuidada con Intención.',
      heroDescription: 'Tratamientos personalizados y rituales tranquilos para sentirte bien en tu piel.',
      heroBook: 'Reserva tu experiencia', heroExplore: 'Ver tratamientos', servicesEyebrow: '01 — TRATAMIENTOS',
      servicesTitle: 'Rituales para<br />Tu Piel.',
      servicesDescription: 'Tratamientos conscientes que acompañan las necesidades de tu piel y realzan su belleza.',
      experienceEyebrow: '02 — LA EXPERIENCIA', experienceTitle: 'Cuidado que<br />Puedes Sentir.',
      experienceDescription: 'Cada cita comienza escuchándote, con un toque cuidadoso y un plan hecho para ti. Combinamos técnicas avanzadas con un ritual sereno y resultados visibles para que cada visita se sienta intencional, restaurativa y realmente efectiva desde el primer momento.',
      contactEyebrow: '03 — HABLEMOS', contactTitle: 'Tu Historia de Piel<br />Comienza Aquí.',
      contactDescription: 'Cuéntanos qué necesita tu piel. Crearemos un ritual pensado especialmente para ti.',
      contact: 'Contáctanos', personalized: 'Personalizado', intentional: 'Con intención', elevated: 'Elevado',
      skincare: 'CUIDADO DE LA PIEL', skincareDescription: 'Tratamientos personalizados y rituales para tu piel.', aesthetics: 'ESTÉTICA',
      aestheticsDescription: 'Experiencias estéticas modernas enfocadas en resultados naturales.', beauty: 'BELLEZA',
      beautyDescription: 'Servicios y productos de belleza cuidadosamente seleccionados.', selfCare: 'AUTOCUIDADO',
      selfCareDescription: 'Experiencias pensadas para ayudarte a bajar el ritmo y reconectar contigo.'
      , productEyebrow: 'LA SELECCIÓN DEL ESTUDIO', productTitle: 'Elegidos para<br /><em>tu ritual.</em>',
      productDescription: 'Una selección consciente de esenciales para mantener una piel sana y luminosa entre cada cita.',
      cleanserType: 'Limpiar', cleanserName: 'Limpiador Confort',
      cleanserDescription: 'Una limpieza suave y cremosa que elimina el día sin dejar la piel tirante.',
      serumType: 'Tratar', serumName: 'Sérum Renovador',
      serumDescription: 'Un ritual concentrado para una piel más uniforme, calmada y visiblemente suave.',
      spfType: 'Proteger', spfName: 'Velo Diario SPF 50',
      spfDescription: 'Protección ligera para cada día, con un acabado transparente que deja la piel cómoda y luminosa.', shop: 'Ver producto'
    }
  };

  let currentLanguage = 'en';

  function setLanguage(language) {
    const copy = translations[language];
    if (!copy) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    document.title = language === 'es' ? 'LUMIÈRE — Belleza, con intención' : 'LUMIÈRE — Beauty, Reimagined';

    const content = {
      '.nav-links [data-section="services"], .mobile-menu [data-section="services"]': copy.navServices,
      '.nav-links [data-section="experience"], .mobile-menu [data-section="experience"]': copy.navExperience,
      '.nav-links [data-section="contact"], .mobile-menu [data-section="contact"]': copy.navContact,
      '.nav-links .book-btn, .mobile-menu .book-btn': copy.book,
      '#mobileCloseBtn': copy.close, '#scrollIndicator .label': copy.scroll,
      '#section-hero .eyebrow': copy.heroEyebrow, '#section-hero .headline': copy.heroTitle,
      '#section-hero .description': copy.heroDescription, '#section-hero .cta.primary': copy.heroBook,
      '#section-hero .cta.secondary': copy.heroExplore, '#section-services .eyebrow': copy.servicesEyebrow,
      '#section-services .headline': copy.servicesTitle, '#section-services .description': copy.servicesDescription,
      '#section-experience .eyebrow': copy.experienceEyebrow, '#section-experience .headline': copy.experienceTitle,
      '#section-experience .description': copy.experienceDescription, '#section-contact .eyebrow': copy.contactEyebrow,
      '#section-contact .headline': copy.contactTitle, '#section-contact .description': copy.contactDescription,
      '#section-contact .cta.primary': copy.book, '#section-contact .cta.secondary': copy.contact,
      '.experience-tags span:nth-child(1)': copy.personalized, '.experience-tags span:nth-child(2)': copy.intentional,
      '.experience-tags span:nth-child(3)': copy.elevated, '.service-list li:nth-child(1) strong': copy.skincare,
      '.service-list li:nth-child(1) span': copy.skincareDescription, '.service-list li:nth-child(2) strong': copy.aesthetics,
      '.service-list li:nth-child(2) span': copy.aestheticsDescription, '.service-list li:nth-child(3) strong': copy.beauty,
      '.service-list li:nth-child(3) span': copy.beautyDescription, '.service-list li:nth-child(4) strong': copy.selfCare,
      '.service-list li:nth-child(4) span': copy.selfCareDescription
      , '[data-product-copy="eyebrow"]': copy.productEyebrow, '[data-product-copy="title"]': copy.productTitle,
      '[data-product-copy="description"]': copy.productDescription,
      '[data-product-copy="cleanserType"]': copy.cleanserType, '[data-product-copy="cleanserName"]': copy.cleanserName,
      '[data-product-copy="cleanserDescription"]': copy.cleanserDescription, '[data-product-copy="serumType"]': copy.serumType,
      '[data-product-copy="serumName"]': copy.serumName, '[data-product-copy="serumDescription"]': copy.serumDescription,
      '[data-product-copy="spfType"]': copy.spfType, '[data-product-copy="spfName"]': copy.spfName,
      '[data-product-copy="spfDescription"]': copy.spfDescription, '[data-product-copy="shop"]': copy.shop
    };

    Object.entries(content).forEach(([selector, text]) => {
      document.querySelectorAll(selector).forEach(element => { element.innerHTML = text; });
    });
    [languageToggle, mobileLanguageToggle].forEach(button => {
      button.textContent = language === 'en' ? 'ES' : 'EN';
      button.setAttribute('aria-label', language === 'en' ? 'Cambiar a español' : 'Switch to English');
    });
  }

  // Always open the experience at the hero instead of a browser-restored scroll position.
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  // Rangos amplios para cada sección (0-1)
  const ranges = [
    { start: 0.00, end: 0.30 }, // Hero
    { start: 0.30, end: 0.60 }, // Services
    { start: 0.60, end: 0.90 }, // Experience
    { start: 0.90, end: 1.00 }  // Contact
  ];

  function getScrollProgress() {
    const containerTop = scrollContainer.offsetTop;
    const maxScroll = scrollContainer.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return 0;
    return Math.min(Math.max((window.scrollY - containerTop) / maxScroll, 0), 1);
  }

  function update() {
    const progress = getScrollProgress();
    const percent = Math.round(progress * 100);

    // Barra de progreso
    progressBar.style.width = percent + '%';

    // Navbar
    if (progress > 0.03) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Scroll indicator
    if (progress > 0.05) scrollIndicator.classList.add('hidden');
    else scrollIndicator.classList.remove('hidden');

    // Visibilidad de secciones (con margen de 0.01)
    sections.forEach((section, idx) => {
      const range = ranges[idx];
      if (!range) return;
      const margin = 0;
      const isActive = progress >= range.start - margin && progress <= range.end + margin;
      if (isActive) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
      // Hero visible al inicio (0%)
      if (idx === 0 && progress < 0.01) {
        section.classList.add('active');
      }
    });

    // Sincronizar video (si tiene duración)
    if (video.duration) {
      const targetTime = progress * video.duration;
      if (Math.abs(targetTime - video.currentTime) > 0.01) {
        video.currentTime = targetTime;
      }
    }
  }

  // Eventos
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  video.addEventListener('loadedmetadata', update);

  // Si el video ya está cargado, actualizar
  if (video.readyState >= 2) {
    update();
  } else {
    video.load();
  }

  // ---- Mobile menu ----
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');

  function toggleMenu(open) {
    const isOpen = (open !== undefined) ? open : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    mobileOverlay.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuBtn.addEventListener('click', () => toggleMenu());
  mobileCloseBtn.addEventListener('click', () => toggleMenu(false));
  mobileOverlay.addEventListener('click', () => toggleMenu(false));
  [languageToggle, mobileLanguageToggle].forEach(button => {
    button.addEventListener('click', () => {
      setLanguage(currentLanguage === 'en' ? 'es' : 'en');
      if (button === mobileLanguageToggle) toggleMenu(false);
    });
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // ---- Navegación por enlaces ----
  document.querySelectorAll('[data-section]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('data-section');
      const target = document.getElementById('section-' + targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Inicializar
  setLanguage(currentLanguage);
  update();
})();