/**
 * ENB Matematik — Ana Etkileşim Betiği (Vanilla JS)
 * - Erişilebilir Mobil Drawer Menü (aria-expanded, ESC, odak yönetimi)
 * - Lite-Embed YouTube Video Modal (youtube-nocookie, focus trap, scroll lock)
 * - Küçük resim (thumbnail) hata fallback yönetimi
 * - Aktif bölüm (scroll-spy) ve IntersectionObserver reveal animasyonları
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. VERİ ODAKLI DERS LİSTESİ (Referans & Doğrulama)
     ======================================================================== */
  const LESSONS = [
    { id: 1, title: 'Çarpanlar ve Katlar, Ebob Ekok', videoId: 'gt11l39BdvA', url: 'https://youtu.be/gt11l39BdvA' },
    { id: 2, title: 'Üslü İfadeler', videoId: 'KP-LuZZuO5Y', url: 'https://youtu.be/KP-LuZZuO5Y' },
    { id: 3, title: 'Köklü İfadeler', videoId: '28t3I8tHJ0I', url: 'https://youtu.be/28t3I8tHJ0I' },
    { id: 4, title: 'Veri Analizi', videoId: 'YVQ0Tt-_g_c', url: 'https://youtu.be/YVQ0Tt-_g_c' },
    { id: 5, title: 'Olasılık', videoId: 'OasUl-Nw06A', url: 'https://youtu.be/OasUl-Nw06A' },
    { id: 6, title: 'Cebirsel İfadeler ve Özdeşlik', videoId: 'j8fSaF8oEnU', url: 'https://youtu.be/j8fSaF8oEnU' },
    { id: 7, title: 'Doğrusal Denklemler, Eşitsizlikler', videoId: 'W4VSweDJLnM', url: 'https://youtu.be/W4VSweDJLnM' },
    { id: 8, title: 'Üçgenler', videoId: 'zePtQhAFbz8', url: 'https://youtu.be/zePtQhAFbz8' },
    { id: 9, title: 'Eşlik ve Benzerlik', videoId: 'W0PpNhEjvoY', url: 'https://youtu.be/W0PpNhEjvoY' },
    { id: 10, title: 'Dönüşüm Geometrisi, Geometrik Cisimler', videoId: 'v9yENG3hLJM', url: 'https://youtu.be/v9yENG3hLJM' },
    { id: 11, title: 'Geometrik Cisimler', videoId: 'Rds8MLWut74', url: 'https://youtu.be/Rds8MLWut74' }
  ];

  // Global erişim veya ilerideki dinamik ihtiyaçlar için dışa aktar
  window.ENB_LESSONS = LESSONS;

  /* ========================================================================
     2. FOOTER OTOMATİK YIL
     ======================================================================== */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ========================================================================
     3. STICKY HEADER & AKTİF BÖLÜM VURGUSU (SCROLL-SPY)
     ======================================================================== */
  const siteHeader = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const handleScrollHeader = () => {
    if (!siteHeader) return;
    if (window.scrollY > 16) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollHeader, { passive: true });
  handleScrollHeader();

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${activeId}`;
              link.classList.toggle('active', isMatch);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ========================================================================
     4. ERİŞİLEBİLİR MOBİL DRAWER MENÜ
     ======================================================================== */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navBackdrop = document.getElementById('navBackdrop');

  const isMobileMenuOpen = () => navToggle && navToggle.getAttribute('aria-expanded') === 'true';

  const openMobileMenu = () => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Menüyü kapat');
    primaryNav.classList.add('is-open');
    if (navBackdrop) navBackdrop.classList.add('is-open');
    document.body.classList.add('nav-open');

    const firstLink = primaryNav.querySelector('a');
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 50);
    }
  };

  const closeMobileMenu = (returnFocus = false) => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Menüyü aç');
    primaryNav.classList.remove('is-open');
    if (navBackdrop) navBackdrop.classList.remove('is-open');
    document.body.classList.remove('nav-open');

    if (returnFocus) {
      navToggle.focus();
    }
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      if (isMobileMenuOpen()) {
        closeMobileMenu(true);
      } else {
        openMobileMenu();
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => closeMobileMenu(true));
    }

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (isMobileMenuOpen()) {
          closeMobileMenu(false);
        }
      });
    });

    // Masaüstü boyuta geçildiğinde açık kalan mobil menüyü sıfırla
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen()) {
        closeMobileMenu(false);
      }
    });
  }

  /* ========================================================================
     5. YOUTUBE THUMBNAIL YÜKLENEMEZSE FALLBACK
     ======================================================================== */
  document.querySelectorAll('.lesson-thumb').forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('is-fallback');
    });
  });

  /* ========================================================================
     6. ERİŞİLEBİLİR LITE-EMBED VİDEO MODAL (LIGHTBOX)
     ======================================================================== */
  const videoModal = document.getElementById('videoModal');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalExternal = document.getElementById('videoModalExternal');
  const videoModalClose = document.getElementById('videoModalClose');
  const videoEmbedContainer = document.getElementById('videoEmbedContainer');
  let lastTriggerEl = null;

  const openVideoModal = (videoId, title, triggerEl) => {
    if (!videoId) return;

    // Yerel dosyadan (file://) açıldığında YouTube iframe Hata 153 verdiği için doğrudan yeni sekmede aç
    if (window.location.protocol === 'file:') {
      window.open(`https://youtu.be/${encodeURIComponent(videoId)}`, '_blank', 'noopener,noreferrer');
      return;
    }

    if (!videoModal || !videoEmbedContainer) return;
    lastTriggerEl = triggerEl || document.activeElement;

    if (videoModalTitle) {
      videoModalTitle.textContent = title || 'LGS Hazırlık Kampı Ders Videosu';
    }

    if (videoModalExternal) {
      videoModalExternal.href = `https://youtu.be/${encodeURIComponent(videoId)}`;
    }

    // Lite-Embed: Yalnızca tıklanınca youtube-nocookie iframe oluşturulur
    videoEmbedContainer.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = title || 'ENB Matematik Ders Videosu';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    videoEmbedContainer.appendChild(iframe);

    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    if (videoModalClose) {
      setTimeout(() => videoModalClose.focus(), 50);
    }
  };

  const closeVideoModal = () => {
    if (!videoModal || !videoEmbedContainer) return;
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    // Videoyu durdurmak için iframe içeriğini temizle
    videoEmbedContainer.innerHTML = '';

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  document.querySelectorAll('.lesson-play-trigger, .lesson-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const videoId = btn.getAttribute('data-video-id');
      const lessonTitle = btn.getAttribute('data-lesson-title');
      openVideoModal(videoId, lessonTitle, btn);
    });
  });

  if (videoModalClose) {
    videoModalClose.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target && e.target.getAttribute('data-close-modal') === 'true') {
        closeVideoModal();
      }
    });
  }

  /* ========================================================================
     7. KLAVYE YÖNETİMİ (ESC İLE KAPATMA & FOCUS TRAP)
     ======================================================================== */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (videoModal && videoModal.classList.contains('is-open')) {
        e.preventDefault();
        closeVideoModal();
        return;
      }
      if (isMobileMenuOpen()) {
        e.preventDefault();
        closeMobileMenu(true);
        return;
      }
    }

    // Video Modal veya Mobil Menü açıkken Tab odak tuzağı (Focus Trap)
    if (e.key === 'Tab') {
      let activeContainer = null;
      if (videoModal && videoModal.classList.contains('is-open')) {
        activeContainer = videoModal.querySelector('.video-modal-dialog');
      } else if (isMobileMenuOpen()) {
        activeContainer = primaryNav;
      }

      if (activeContainer) {
        const focusableEls = activeContainer.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableEls.length === 0) return;

        const firstEl = focusableEls[0];
        const lastEl = focusableEls[focusableEls.length - 1];

        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
  });

  /* ========================================================================
     8. SCROLL REVEAL (INTERSECTION OBSERVER)
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }
});
