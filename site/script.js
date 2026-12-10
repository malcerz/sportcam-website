/* SportCam website: bilingual content, accessible menu, subtle progressive effects. */
(() => {
  'use strict';

  const translations = {
    pl: {
      pageTitle: 'SportCam — telemetria, porównywanie i analiza jakości wideo',
      pageDescription: 'SportCam — narzędzia do telemetrii wideo, porównywania nagrań z kamer sportowych oraz oceny jakości kompresji.',
      skip: 'Przejdź do treści', navProducts: 'Produkty', navWorkflow: 'Jak to działa', navTechnology: 'Technologie', navFaq: 'FAQ',
      heroEyebrow: 'JEDEN EKOSYSTEM. TRZY NARZĘDZIA.', heroTitle1: 'Zobacz więcej.', heroTitle2: 'Porównuj lepiej.', heroTitle3: 'Mierz jakość.',
      heroDesc: 'Od surowego nagrania do szczegółowej analizy. Telemetria, synchronizacja wielu kamer i ocena kompresji — zaprojektowane z myślą o kamerach sportowych.',
      discover: 'Odkryj aplikacje', githubProjects: 'Projekty na GitHub', metricTelemetry: 'Telemetria GPS', metricMulticam: 'Synchronizacja kamer', metricQuality: 'Analiza kompresji',
      heroBottom: 'NARZĘDZIA DLA TWÓRCÓW I PASJONATÓW WIDEO', sectionOne: '01 / EKOSYSTEM', productsTitle: 'Trzy perspektywy. Jedno nagranie.',
      productsLead: 'Każda aplikacja rozwiązuje inny problem. Razem tworzą zestaw narzędzi do pracy z materiałem z kamer sportowych.',
      hudTag: 'DANE W RUCHU', hudCardDesc: 'Ożyw swoje nagrania. Dodaj prędkość, trasę, kompas i telemetrię bezpośrednio do obrazu.',
      comparatorTag: 'JEDEN MOMENT. DWA UJĘCIA.', comparatorCardDesc: 'Zsynchronizuj dwa nagrania, oglądaj je obok siebie i eksportuj wspólny materiał.',
      evaluatorTag: 'LICZBY ZAMIAST DOMYSŁÓW', evaluatorCardDesc: 'Analizuj jakość kompresji, zmienność QP, banding i złożoność obrazu bez pliku źródłowego.',
      learnMore: 'Poznaj możliwości', ecosystemCaption: 'SPORTCAM / VIDEO TOOLKIT',
      hudOverline: '01 / SPORTCAMHUD', hudTitle1: 'Twoja trasa.', hudTitle2: 'W każdym kadrze.',
      hudDetail: 'Zmień zwykły film w zapis pełen danych. Łącz telemetrię z kamery i zewnętrzne pliki GPS, dobieraj układ wskaźników, a następnie eksportuj materiał z nałożonym HUD-em.',
      hudBullet1: 'Dane z FIT, GPX i telemetrii kamery, w tym GoPro GPMF', hudBullet2: 'Prędkość, czas, wysokość, mapa trasy i kompas',
      hudBullet3: 'Personalizacja wyglądu i położenia wskaźników', hudBullet4: 'Sprzętowo przyspieszony rendering na obsługiwanych GPU',
      followUpdates: 'Aktualności projektu', hudDownload: 'Pobierz SportCamHUD 1.18.0 (.exe)', hudRelease: 'Najnowsze wydanie na GitHubie', hudSourceNote: 'Windows 11 (64-bit) · plik samorozpakowujący',
      comparatorOverline: '02 / SPORTCAMCOMPARATOR', comparatorTitle1: 'Dwie kamery.', comparatorTitle2: 'Jeden punkt odniesienia.',
      comparatorDetail: 'Porównuj nagrania tej samej sceny bez żmudnego montażu. Synchronizuj materiały, kontroluj prędkość odtwarzania i przygotowuj wspólny film porównawczy.',
      comparatorBullet1: 'Podgląd obok siebie lub góra–dół', comparatorBullet2: 'Synchronizacja na podstawie audio i korekta ręczna',
      comparatorBullet3: 'Obsługa telemetrii, nakładek i materiałów HDR/HLG', comparatorBullet4: 'Ścieżki eksportu GPU NVIDIA, AMD i Intel; awaryjnie CPU',
      viewSource: 'Zobacz kod na GitHub',
      evaluatorOverline: '03 / SPORTCAMEVALUATOR', evaluatorTitle1: 'Jakość obrazu.', evaluatorTitle2: 'W liczbach.',
      evaluatorDetail: 'Oceniaj ślady kompresji H.264, H.265, AV1 i VP9 bez dostępu do oryginalnego nagrania. Wynik 0–100 łączy analizę kwantyzacji, złożoności sceny i widocznego bandingu.',
      evaluatorBullet1: 'QP klatek, struktura GOP, rozmiary ramek i bity na piksel', evaluatorBullet2: 'SI/TI do określania złożoności scen i ruchu',
      evaluatorBullet3: 'CAMBI do wykrywania bandingu, wykresy i eksport wyników', evaluatorBullet4: 'Tryby szybki, zrównoważony i dokładny',
      evaluatorCaveat: 'Wynik jest autorską oceną heurystyczną, nie oficjalną metryką VMAF ani uniwersalnym pomiarem jakości obrazu.',
      sectionTwo: '02 / WORKFLOW', workflowTitle: 'Pełniejszy obraz nagrania.', workflowDesc: 'Od trasy i parametrów jazdy, przez ujęcia z wielu kamer, po świadomą ocenę kompresji.',
      workStep1Title: 'Dodaj kontekst', workStep1Desc: 'Pokaż na filmie trasę, prędkość i parametry z GPS oraz czujników.',
      workStep2Title: 'Zestaw ujęcia', workStep2Desc: 'Porównaj ten sam moment z dwóch kamer i wyeksportuj wspólny film.',
      workStep3Title: 'Zbadaj jakość', workStep3Desc: 'Sprawdź, jak kompresja wpływa na obraz — bez pliku referencyjnego.',
      sectionThree: '03 / POD MASKĄ', technologyTitle: 'Technologia ma działać. Nie przeszkadzać.',
      technologyDesc: 'SportCam powstaje z myślą o pracy z wymagającymi plikami wideo, zaawansowanej telemetrii i wykorzystaniu dostępnych możliwości sprzętu.',
      seeDevelopment: 'Zobacz rozwój projektów', activeDevelopment: 'AKTYWNY ROZWÓJ', techData: 'Dane i synchronizacja',
      techCodecs: 'Kodeki w ekosystemie', techGpu: 'Przetwarzanie wideo', techMetrics: 'Analiza kompresji', hardwareNote: 'Obsługa zależna od konfiguracji sprzętowej',
      sectionFour: '04 / WARTO WIEDZIEĆ', faqTitle: 'Najczęstsze pytania', faqLead: 'Najważniejsze informacje przed rozpoczęciem pracy z narzędziami SportCam.',
      faqQ1: 'Czy wszystkie aplikacje działają na Windows?', faqA1: 'To projekty desktopowe rozwijane przede wszystkim dla Windows. Konkretne wymagania zależą od programu oraz wybranej metody przetwarzania wideo.',
      faqQ2: 'Czy SportCamEvaluator potrzebuje filmu źródłowego?', faqA2: 'Nie. Ocenia ślady kompresji w samym pliku. Wynik ma charakter heurystyczny; nie należy utożsamiać go z VMAF ani traktować jako pomiaru wszystkich aspektów jakości obrazu.',
      faqQ3: 'Czy akceleracja GPU zawsze działa tak samo?', faqA3: 'Nie. Dostępne dekodery, enkodery i formaty zależą od karty graficznej, sterownika, kodeka i aplikacji. Poszczególne programy udostępniają różne ścieżki przetwarzania.',
      faqQ4: 'Gdzie znaleźć kod i informacje o nowych wersjach?', faqA4: 'Kod wszystkich trzech aplikacji jest dostępny na GitHubie. Wersję SportCamHUD na Windows 11 można pobrać z sekcji SportCamHUD na tej stronie. Aktualności projektu znajdziesz na Facebooku.',
      ctaEyebrow: 'DOŁĄCZ DO PROJEKTU', ctaTitle: 'SportCam rozwija się dalej.', ctaDesc: 'Obserwuj postępy, nowe funkcje, testy wydajności i kolejne wydania aplikacji.',
      facebookButton: 'Obserwuj na Facebooku', footerTagline: 'Więcej danych. Więcej perspektyw. Lepsze decyzje o jakości wideo.', footerProjects: 'PROJEKTY', footerLinks: 'LINKI', privacyLink: 'Prywatność',
      footerMade: 'Stworzone z pasji do obrazu i technologii.', backToTop: 'Do góry ↑',
      legalEyebrow: 'INFORMACJE O STRONIE', legalTitle: 'Prywatność',
      legal1Title: 'Jakie dane zbieramy?', legal1: 'Ta statyczna witryna nie zawiera formularzy, analityki, reklam ani zewnętrznych skryptów śledzących. Strona nie ustawia własnych plików cookie.',
      legal2Title: 'Przełączanie języka', legal2: 'Wybrany język jest zapisywany lokalnie w pamięci przeglądarki (localStorage), aby pozostał wybrany przy kolejnej wizycie. Informacja ta nie jest przesyłana przez witrynę na serwer.',
      legal3Title: 'Hosting i logi', legal3: 'Dostawca hostingu może technicznie przetwarzać adres IP i metadane żądania w celu udostępnienia strony, zapewnienia bezpieczeństwa i obsługi usługi. Zakres i okres przechowywania zależą od wybranego dostawcy hostingu.',
      legal4Title: 'Linki zewnętrzne', legal4: 'Kliknięcie odnośników do GitHub lub Facebook otwiera serwisy zewnętrzne, których zasady prywatności są odrębne od tej strony.',
      legalBack: '← Wróć na stronę główną'
    },
    en: {
      pageTitle: 'SportCam — video telemetry, comparison and quality analysis',
      pageDescription: 'SportCam — tools for video telemetry, action camera footage comparison and compression quality analysis.',
      skip: 'Skip to content', navProducts: 'Products', navWorkflow: 'How it works', navTechnology: 'Technology', navFaq: 'FAQ',
      heroEyebrow: 'ONE ECOSYSTEM. THREE TOOLS.', heroTitle1: 'See more.', heroTitle2: 'Compare better.', heroTitle3: 'Measure quality.',
      heroDesc: 'From raw footage to in-depth analysis. Telemetry, multi-camera synchronization and compression assessment — purpose-built for action camera video.',
      discover: 'Explore the tools', githubProjects: 'Projects on GitHub', metricTelemetry: 'GPS telemetry', metricMulticam: 'Camera synchronization', metricQuality: 'Compression analysis',
      heroBottom: 'TOOLS FOR VIDEO MAKERS AND ENTHUSIASTS', sectionOne: '01 / THE ECOSYSTEM', productsTitle: 'Three perspectives. One recording.',
      productsLead: 'Each app solves a different problem. Together, they offer a toolkit for working with action camera footage.',
      hudTag: 'DATA IN MOTION', hudCardDesc: 'Bring footage to life. Overlay speed, routes, compass headings and telemetry directly on video.',
      comparatorTag: 'ONE MOMENT. TWO ANGLES.', comparatorCardDesc: 'Synchronize two recordings, preview them side by side and export a combined video.',
      evaluatorTag: 'NUMBERS OVER GUESSWORK', evaluatorCardDesc: 'Examine compression quality, QP variation, banding and scene complexity without a source file.',
      learnMore: 'Explore features', ecosystemCaption: 'SPORTCAM / VIDEO TOOLKIT',
      hudOverline: '01 / SPORTCAMHUD', hudTitle1: 'Your route.', hudTitle2: 'Every frame.',
      hudDetail: 'Turn ordinary footage into data-rich video. Combine camera telemetry with external GPS files, customize your overlay layout and export video with a rendered HUD.',
      hudBullet1: 'FIT, GPX and camera telemetry sources, including GoPro GPMF', hudBullet2: 'Speed, time, elevation, route maps and compass',
      hudBullet3: 'Customizable gauge styles and placement', hudBullet4: 'Hardware-accelerated rendering on supported GPUs',
      followUpdates: 'Project updates', hudDownload: 'Download SportCamHUD 1.18.0 (.exe)', hudRelease: 'Latest release on GitHub', hudSourceNote: 'Windows 11 (64-bit) · self-extracting package',
      comparatorOverline: '02 / SPORTCAMCOMPARATOR', comparatorTitle1: 'Two cameras.', comparatorTitle2: 'One reference point.',
      comparatorDetail: 'Compare footage of the same scene without tedious manual editing. Synchronize recordings, control playback speed and create a single comparison video.',
      comparatorBullet1: 'Side-by-side and stacked preview modes', comparatorBullet2: 'Audio-based synchronization and manual adjustment',
      comparatorBullet3: 'Telemetry, overlay and HDR/HLG footage support', comparatorBullet4: 'GPU export paths for NVIDIA, AMD and Intel, with CPU fallback',
      viewSource: 'View source on GitHub',
      evaluatorOverline: '03 / SPORTCAMEVALUATOR', evaluatorTitle1: 'Video quality.', evaluatorTitle2: 'Quantified.',
      evaluatorDetail: 'Assess H.264, H.265, AV1 and VP9 compression artifacts without the original video. A 0–100 score combines quantization, scene complexity and visible banding analysis.',
      evaluatorBullet1: 'Frame QP, GOP structure, frame sizes and bits per pixel', evaluatorBullet2: 'SI/TI measurements for spatial and temporal complexity',
      evaluatorBullet3: 'CAMBI for banding detection, charts and result exports', evaluatorBullet4: 'Fast, balanced and accurate modes',
      evaluatorCaveat: 'The score is a custom heuristic, not an official VMAF score or a universal measure of image quality.',
      sectionTwo: '02 / WORKFLOW', workflowTitle: 'Get the complete picture.', workflowDesc: 'From route and riding data to multiple camera perspectives and informed compression analysis.',
      workStep1Title: 'Add context', workStep1Desc: 'Show routes, speed and data from GPS devices and sensors on your footage.',
      workStep2Title: 'Compare footage', workStep2Desc: 'Line up the same moment from two cameras and export a combined video.',
      workStep3Title: 'Analyze quality', workStep3Desc: 'Understand how compression affects footage — without reference video.',
      sectionThree: '03 / UNDER THE HOOD', technologyTitle: 'Technology should work. Not get in the way.',
      technologyDesc: 'SportCam is designed around demanding video files, advanced telemetry and using the capabilities of available hardware.',
      seeDevelopment: 'Follow development', activeDevelopment: 'IN DEVELOPMENT', techData: 'Data and synchronization',
      techCodecs: 'Codecs across the toolkit', techGpu: 'Video processing', techMetrics: 'Compression analysis', hardwareNote: 'Capabilities depend on hardware configuration',
      sectionFour: '04 / GOOD TO KNOW', faqTitle: 'Frequently asked questions', faqLead: 'A few essentials before you start using SportCam tools.',
      faqQ1: 'Do all applications run on Windows?', faqA1: 'These are desktop projects primarily developed for Windows. Exact requirements depend on the application and the selected video-processing path.',
      faqQ2: 'Does SportCamEvaluator require original footage?', faqA2: 'No. It evaluates compression artifacts from the file itself. Its heuristic score is not VMAF and does not quantify every aspect of image quality.',
      faqQ3: 'Will GPU acceleration work the same everywhere?', faqA3: 'No. Supported decoders, encoders and formats depend on your graphics card, drivers, codec and application. The tools provide different processing paths.',
      faqQ4: 'Where can I find the source and release news?', faqA4: 'The source code for all three apps is available on GitHub. Download SportCamHUD for Windows 11 from the SportCamHUD section on this page. Follow the project on Facebook for updates.',
      ctaEyebrow: 'JOIN THE PROJECT', ctaTitle: 'SportCam keeps evolving.', ctaDesc: 'Follow the latest features, performance experiments and application releases.',
      facebookButton: 'Follow on Facebook', footerTagline: 'More data. More perspectives. Better video quality decisions.', footerProjects: 'PROJECTS', footerLinks: 'LINKS', privacyLink: 'Privacy',
      footerMade: 'Built out of a passion for video and technology.', backToTop: 'Back to top ↑',
      legalEyebrow: 'ABOUT THIS WEBSITE', legalTitle: 'Privacy',
      legal1Title: 'What data do we collect?', legal1: 'This static website has no forms, analytics, advertising or third-party tracking scripts. The site does not set its own cookies.',
      legal2Title: 'Language preference', legal2: 'Your selected language is stored locally in browser localStorage so it persists between visits. The website does not send this preference to a server.',
      legal3Title: 'Hosting and logs', legal3: 'The hosting provider may technically process IP addresses and request metadata to deliver the site, maintain security and operate its service. The scope and retention period depend on the selected hosting provider.',
      legal4Title: 'External links', legal4: 'Links to GitHub and Facebook take you to external sites with privacy policies separate from this website.',
      legalBack: '← Back to home'
    }
  };

  document.documentElement.classList.add('js');

  let language = 'pl';
  try {
    const preference = localStorage.getItem('sportcam.language');
    language = preference === 'pl' || preference === 'en'
      ? preference : (navigator.language || 'pl').toLowerCase().startsWith('pl') ? 'pl' : 'en';
  } catch (_e) {
    language = (navigator.language || 'pl').toLowerCase().startsWith('pl') ? 'pl' : 'en';
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;
    language = lang;
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(t, key)) node.textContent = t[key];
    });
    const isLegalPage = document.body.classList.contains('legal-body');
    document.title = isLegalPage ? `${t.legalTitle} — SportCam` : t.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.pageDescription);
    document.querySelectorAll('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    const toggle = document.getElementById('menu-toggle');
    if (toggle) toggle.setAttribute('aria-label', lang === 'pl' ? 'Otwórz menu' : 'Open menu');
    try { localStorage.setItem('sportcam.language', lang); } catch (_e) { /* private mode */ }
  }
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });
  setLanguage(language);

  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
  }

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const progress = document.getElementById('scroll-progress');
  if (progress) {
    let framePending = false;
    function updateProgress() {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${Math.min(100, Math.max(0, window.scrollY / max * 100))}%`;
      framePending = false;
    }
    window.addEventListener('scroll', () => {
      if (!framePending) { framePending = true; requestAnimationFrame(updateProgress); }
    }, {passive:true});
    updateProgress();
  }

  const targets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, {rootMargin:'0px 0px -28px 0px',threshold:0.07});
    targets.forEach(target => observer.observe(target));
  } else {
    targets.forEach(target => target.classList.add('is-visible'));
  }
})();
