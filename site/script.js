/* SportCam website: bilingual content (Polish lives in the HTML, English below), accessible menu, subtle progressive effects. */
(() => {
  'use strict';

  const en = {
    pageTitle: 'SportCamHUD — telemetry HUD for action camera videos · Windows and Android',
    pageDescription: 'SportCamHUD is a free app that overlays telemetry (speed, heart rate, power, cadence, map, charts) on action camera footage. Fast GPU-accelerated 4K export on NVIDIA, AMD and Intel. Available for Windows 11 and Android with the same HUD presets.',
    skip: 'Skip to content',
    navFeatures: 'Features', navSpeed: 'Speed', navIndicators: 'Indicators', navAndroid: 'Android', navGpu: 'GPU', navTools: 'Tools', navFaq: 'FAQ', navDownload: 'Download',

    heroPill: 'NEW · SportCamHUD 1.19 · HUD profile bar',
    heroTitle1: 'Your ride.', heroTitle2: 'In numbers.', heroTitle3: 'On every frame.',
    heroLead: 'SportCamHUD overlays speed, heart rate, power, cadence, a route map, charts and a compass on your action camera footage — straight from FIT and GPX files or from the camera’s own telemetry. 4K export uses NVIDIA, AMD and Intel GPU acceleration, and your HUD presets also work in the Android app.',
    ctaWindows: 'Download for Windows', ctaAndroid: 'Download Android APK',
    badgeFree: 'Free', badgeOpen: 'Open source · GPL-3.0', badgeLang: 'Polish and English', badgeUpdate: 'Automatic updates',
    statusExport: 'EXPORTING',
    phoneTab1: 'Project', phoneTab2: 'Indicators', phoneTab3: 'Export',
    phoneRow1: 'Speed', phoneRow2: 'Route map', phoneRow3: 'Heart rate', phoneRow4: 'Cadence', phoneRow5: 'Compass', phoneRow6: 'Altitude',
    phoneExport: 'Render with HUD',
    chipPreset: '1 preset · 2 platforms',
    stat1: 'HEVC Main10, HLG and AV1 on supported GPUs',
    statFps: 'fps',
    stat2: '4K export with a full HUD, even on a laptop’s integrated graphics*',
    stat3: 'render paths: NVIDIA, AMD, Intel, Generic D3D11 and CPU',
    stat4: 'shared HUD preset format for Windows and Android',
    stat5: 'intermediate audio files — sound is muxed into the MP4 live',
    sourcesLabel: 'WORKS WITH DATA FROM',

    featEyebrow: '01 / CAPABILITIES',
    featTitle1: 'Everything you need', featTitle2: 'to let your video tell the whole story.',
    featLead: 'From loading the footage, through matching the data and designing the HUD, to a finished MP4 — in one app, without an editing suite or copying values by hand.',
    f1Title: 'Telemetry from many sources',
    f1Desc: 'FIT files (e.g. Garmin), GPX and data recorded by the camera itself: GoPro GPMF, supported DJI metadata and Insta360 Ace Pro. When several sources are available, each metric uses the best one: FIT → GPX → GPMF.',
    f2Title: 'SmartSync — automatic synchronisation',
    f2Desc: 'The app aligns telemetry time with the video on its own (also using the camera’s GPS track and IMU), and you can fine-tune it to the second. Recordings that the camera split into consecutive MP4 files are combined into one project.',
    f3Title: 'Garmin Connect and Strava',
    f3Desc: 'No need to hunt for the activity file. Connect your account and SportCamHUD picks the workout that matches the footage by time and location, downloads it and keeps it in a local cache.',
    f4Title: 'HUD editor with live preview',
    f4Desc: 'Drag indicators around the frame, change size, colours, fonts, opacity, ranges and styles. Save finished layouts as profiles and switch between them with one click on the tile bar.',
    f5Title: 'Maps that keep up',
    f5Desc: 'Route and current position on CARTO/OpenStreetMap or Esri satellite imagery. North-up or heading-up (track-up), round or rectangular. Tiles are kept in a persistent cache.',
    f6Title: 'Charts with a cursor',
    f6Desc: 'Altitude, heart rate, power or cadence profiles for the whole activity, the video only or a moving time window — with a cursor marking the current moment and an option to skip pauses.',
    f7Title: 'Trimming and export queue',
    f7Desc: 'Cut boring parts with A/B markers — video, HUD and audio share the same cut plan, so nothing drifts out of sync. Add more videos to the queue and render them one after another.',
    f8Title: 'Transparent export statistics',
    f8Desc: 'FPS, progress, estimated finish time, the backend, encoder and graphics card actually used, QP, plus CPU and GPU power draw in watts and energy in Wh — whenever the hardware exposes that data.',
    f9Title: 'Safe updates',
    f9Desc: 'The app checks for new releases on its own, verifies the SHA-256 of the downloaded package and never interrupts a running export. Settings, layouts, presets, fonts and the map cache stay untouched, and if something goes wrong it rolls back to the previous version.',

    speedEyebrow: '02 / PERFORMANCE',
    speedTitle1: 'Fast by design.', speedTitle2: 'Not for show.',
    speedLead: 'Frames don’t bounce needlessly between the graphics card and the processor. Decoding, HUD compositing and encoding happen on the GPU while the CPU prepares the next indicator layers in parallel. An hour-long video no longer means waiting all night.',
    speedB1: 'Hardware D3D11 pipeline: GPU decoder → HUD compositing → NVENC, AMF or QSV encoder',
    speedB2: 'Parallel indicator rendering with a sensible number of worker processes, without flooding memory',
    speedB3: 'LIVE MUX: audio from the original MP4 goes into the output on the fly, with no extraction and no re-muxing',
    speedB4: 'No “Loading” screen: telemetry, maps and the first frame are prepared while the file opens',
    speedB5: 'Maps come from a persistent cache — no waiting for the network during rendering',
    speedB6: 'Fast GPU scaling from 4K to lower resolutions, without trading image quality for a fake FPS gain',
    pipe1: '4K source', pipe2: 'decoding', pipe3: 'D3D11 compositing', pipe5: '+ LIVE MUX audio',
    benchTitle: 'SAMPLE MEASUREMENT · 4K HEVC 10-BIT',
    benchRow1: 'Real-time playback of the footage', benchRow2: 'Full HUD — average over the whole export', benchRow3: 'Full HUD — steady state',
    benchUnit: 'frames per second · higher = faster',
    benchNote: '* Developer measurement: laptop with Intel Core i7-1265U (Iris Xe) on AC power, 1000 frames of GoPro 3840×2160 HEVC 10-bit HLG footage, 18 indicators including a map, compass and charts, Intel Native QSV, 60 Mb/s bitrate, preview off. That is about 2× faster than real time. Results depend on the graphics card, driver, footage and HUD layout; dedicated NVIDIA and AMD cards have their own optimised paths.',

    showEyebrow: '03 / A REAL EXPORT',
    showTitle1: 'This is what a video looks like', showTitle2: 'straight out of SportCamHUD.',
    showLead: 'No retouching, no editing. Every element can be moved, resized, recoloured or switched off.',
    hsMap: 'Satellite map with route', hsDist: 'Distance bar', hsCompass: 'Compass', hsSpeed: 'Speedometer and power', hsCad: 'Cadence chart', hsHr: 'Heart rate chart',
    showCaption: 'A frame from a real export: GoPro camera data and a Garmin bike computer (FIT), Esri map, charts with a current-moment cursor.',

    indEyebrow: '04 / INDICATORS',
    indTitle1: 'Dozens of indicators.', indTitle2: 'Seven ways to show them.',
    indLead: 'Show only what matters — or everything at once. Available values depend on what was recorded in the footage and the activity file.',
    ic1Title: 'Riding and GPS', ic1a: 'Current speed', ic1b: 'Average speed', ic1c: 'Distance', ic1d: 'Altitude', ic1e: 'Gradient', ic1f: 'Heading / compass', ic1g: 'Lean angle',
    ic2Title: 'Sport data', ic2a: 'Heart rate', ic2b: 'Cadence', ic2c: 'Power', ic2d: 'Ambient temperature',
    ic3Title: 'Map', ic3a: 'GPS route', ic3b: 'Current position', ic3c: 'Static map', ic3d: 'Following map',
    ic4Title: 'Time', ic4a: 'Date', ic4b: 'Clock time', ic4c: 'Elapsed time', ic4d: 'Moving time',
    ic5Title: 'Camera', ic5b: 'Exposure time', ic5c: 'Camera temperature', ic5d: 'Battery',
    ic6Title: 'Devices and sensors', ic6a: 'Garmin battery', ic6b: 'Voltage', ic6d: 'Extra FIT fields', ic6e: 'Bike radar',
    ic7Title: 'Custom elements', ic7a: 'Any text', ic7b: 'Labels and units', ic7c: 'Custom fonts', ic7d: 'Custom PNG graphics',
    form1: 'Needle gauge', form2: 'Linear bar', form3: 'Segment bar', form4: 'Chart with cursor', form5: 'Route map', form6: 'Compass', form7: 'Text value',

    andEyebrow: '05 / SPORTCAMHUD FOR ANDROID',
    andTitle1: 'The same presets.', andTitle2: 'Now in your pocket.',
    andLead: 'SportCamHUD also has a native Android app. It uses the same HUD preset format as the Windows version — design a layout on a big screen, export the JSON file and load it on your phone. Or the other way round: start on the go, finish at your desk.',
    andCallout: 'Layout import and export keep indicator names, data sources, styles, positions as a percentage of the frame and global settings. The Android factory layout is exactly the same def_layout.json the Windows version uses.',
    andB1: 'GoPro telemetry (GPMF) read straight from the MP4 — GPS, ISO, shutter, temperature, IMU-based lean angle',
    andB2: 'FIT files via the official Garmin FIT SDK, plus Garmin Connect sign-in with automatic activity matching',
    andB3: 'SmartSync just like on Windows, plus manual time correction',
    andB4: 'Hardware H.264, HEVC and AV1 export via Media3 — where the phone has a suitable encoder',
    andB5: 'Multi-file projects: consecutive chapters joined into one video with HUD and audio',
    andB6: 'Touch editor: drag indicators with a finger, 1–4× zoom, full-screen mode',
    andB7: 'Desktop mode on external displays and in windows (e.g. Ready For)',
    andB8: 'Built-in export benchmark and updates from GitHub with APK signature verification',
    andSource: 'Source code',
    andNote: 'Android 8.0 or newer. Development version (1.6.x). Not every advanced Windows graphics effect has an identical Android renderer yet; GPX and DJI telemetry are not supported yet.',

    gpuEyebrow: '06 / HARDWARE ACCELERATION',
    gpuTitle1: 'Your graphics card', gpuTitle2: 'finally earns its keep.',
    gpuLead: 'Dedicated Native paths for tested chips and a universal Generic D3D11 path for other cards. All of them use hardware decoding and encoding — Generic is not a software mode.',
    gpuNv: 'HEVC and AV1, 4K → 4K. A separate, optimised library for older Pascal cards.',
    gpuAmd: 'Track-up map rotated on the GPU, charts and speedometer drawn over the map with correct layer order.',
    gpuIntel: '4K source with downscaling, HEVC SDR 8-bit and Main10, GPU preview.',
    gpuGeneric: 'Universal hardware path for other cards and any resolution, with a choice of specific adapter.',
    gpuOther: 'and other GPUs',
    gpuCpuTitle: 'Software', gpuCpu: 'When you deliberately choose an export without a GPU. Always clearly labelled in the interface.', gpuCpuAny: 'any computer',
    hon1Title: 'No silent fallback', hon1: 'If you choose a GPU, the app will not quietly switch to the CPU. You always see the backend, encoder and card actually used.',
    hon2Title: 'HDR stays HDR', hon2: 'GoPro HLG footage can be kept as HEVC Main10 HLG. SDR stays SDR BT.709 — 10-bit doesn’t automatically mean HDR.',
    hon3Title: 'Quality stays the same', hon3: 'VBR with a target bitrate, correct resolution and rotation. Speed-ups never come at the cost of a worse picture.',

    wfEyebrow: '07 / HOW IT WORKS',
    wfTitle: 'From footage to finished video in four steps.',
    wf1Title: 'Open the MP4', wf1: 'Pick a video (or several consecutive camera files). Telemetry, maps and the first frame are prepared in the background.',
    wf2Title: 'Match the data', wf2: 'Add a FIT or GPX file, or fetch the activity from Garmin Connect or Strava. SmartSync aligns the time.',
    wf3Title: 'Lay out the HUD', wf3: 'Pick a profile from the tile bar or drag indicators on the preview. Trim the parts you don’t need.',
    wf4Title: 'Export', wf4: 'Choose codec, bitrate and GPU. Render right away, or add it to the queue and get on with something else.',

    dlEyebrow: '08 / DOWNLOAD',
    dlTitle: 'Choose your platform.',
    dlLead: 'Both versions are free and open source. No account, no subscription, and no separate Python or FFmpeg install.',
    dlForWin: 'for Windows', dlWinVer: 'Version 1.19 · Windows 11 x64',
    dlWin1: 'EXE installer: Start menu shortcut, no console window', dlWin2: 'Or a portable ZIP — unpack and run', dlWin3: 'Bundled runtime, FFmpeg and player', dlWin4: 'Automatic updates with rollback',
    dlWinBtn: 'Latest release (EXE / ZIP)',
    dlWinNote: 'The package is about 450 MB. An NVIDIA, AMD or Intel graphics card with hardware HEVC encoding is recommended.',
    dlForAnd: 'for Android', dlAndVer: 'Version 1.6 · Android 8.0+',
    dlAnd1: 'Signed APK from GitHub Releases', dlAnd2: 'The same HUD presets as on Windows', dlAnd3: 'Exports to Movies/SportCamHUD, share from the gallery', dlAnd4: 'In-app updates after signature verification',
    dlAndBtn: 'Download APK',
    dlAndNote: 'On first install Android will ask you to allow installs from this source.',

    ecoEyebrow: '09 / SPORTCAM ECOSYSTEM',
    ecoTitle1: 'More tools', ecoTitle2: 'for action camera footage.',
    compKicker: 'ONE MOMENT. TWO ANGLES.',
    ecoLead: 'Alongside SportCamHUD, two more free Windows programs are being built. One puts two angles of the same moment into a single video. The other measures how much quality compression took away.',
    compS1: 'recordings in one frame', compS2: 'camera telemetry formats', compS3: 'export paths',
    compStatus: 'RELEASE 1.1.0 · MIT LICENCE',
    compLead: 'Two cameras on one bike, two riders on the same descent, or the same route ridden twice. SportCamComparator plays both recordings at once, synchronises them and exports a single comparison video with telemetry and overlays.',
    compB1: 'Side-by-side or top–bottom view with aspect ratio and padding adjustment',
    compB2: 'AutoSync by audio plus manual offset correction',
    compB3: 'Playback speed control for both recordings',
    compB4: 'Native telemetry from GoPro GPMF, DJI Osmo Action 4/5/6 and Insta360 Ace Pro',
    compB5: 'Telemetry overlays in the preview and in the finished video',
    compB6: 'Live export preview in the program window',
    compB7: 'D3D11 Zero-Copy export: 10-bit P010, HLG/BT.2020 and rotation without copying frames through the CPU',
    compB8: 'Hardware encoding on NVIDIA (Modern and Legacy), AMD AMF and Intel QSV; CPU as the fallback path',
    compDownload: 'Download the latest release',
    evalKicker: 'NUMBERS INSTEAD OF GUESSES',
    sc1: 'excellent', sc2: 'very good', sc3: 'good', sc4: 'average', sc5: 'poor', sc6: 'very poor',
    evalStatus: 'IN PRODUCTION · NOT RELEASED YET',
    evalLead: 'How much quality did compression take? SportCamEvaluator answers with a number from 0 to 100 and does not need the original recording to do it. It analyses H.264, H.265, AV1 and VP9 files straight from the camera, from a phone or after export. Useful for comparing cameras, bitrate settings and encoders.',
    evalW1: 'weight 70%', evalW2: 'weight 30%', evalW3: 'penalty', evalW4: 'context',
    evalM1: 'Per-frame QP read from the stream headers, without decoding the picture.',
    evalM2: 'Scene and motion complexity per ITU-T P.910, which normalises bitrate against the content.',
    evalM3: 'Banding detection in sky and shadow gradients (libvmaf).',
    evalM4: 'I/P/B frame types and sizes, GOP structure and bits per pixel.',
    evalB1: 'Scoring in 1 s windows: 75% average plus 25% from the worst 5% of segments, so weak moments do not vanish in the average',
    evalB2: 'Fast, Balanced and Accurate modes',
    evalB3: 'Automatic choice of decoder (CPU, CUDA/NVDEC, D3D11VA) and process count, remembered for your hardware',
    evalB4: 'Analyse many files in a row, charts, JSON export and a command-line batch mode',
    evalB5: 'Result cache: a file analysed once does not need to be computed again',
    evalCaveat: 'This is an original heuristic calibrated against VMAF, not an official metric. It does not measure lens sharpness, exposure or sensor noise, so cameras are best compared on the same scene.',
    evalFollow: 'Follow development on GitHub',
    viewSource: 'View on GitHub',

    openEyebrow: '10 / OPEN SOURCE',
    openTitle: 'Free software you can inspect.',
    openLead: 'SportCamHUD is released under the GNU GPL v3.0 or later. The source code, in-house FFmpeg and player builds, and SHA-256 checksums of every package are publicly available on GitHub Releases.',
    open1: 'program licence', open2: 'verification of every package', open3: 'interface that works offline', open4: 'no account, no subscription',

    faqEyebrow: '11 / GOOD TO KNOW',
    faqTitle: 'Frequently asked questions',
    faqLead: 'Didn’t find an answer? Check the README on GitHub or write on the project’s Facebook page.',
    q1: 'Is SportCamHUD free?', a1: 'Yes. It’s free software under GPL-3.0-or-later — no fees, accounts or subscriptions. If you’d like to support development, you can buy the author a coffee.',
    q2: 'Which cameras does it work with?', a2: 'It reads telemetry stored in the file from GoPro cameras (GPMF), supported DJI models and the Insta360 Ace Pro. With any other camera, a FIT or GPX file from a bike computer, watch or phone is enough.',
    q3: 'Do I need a Garmin device or a FIT file?', a3: 'No, if your camera recorded GPS — then speed, distance, altitude, heading and the map come from the footage. A FIT or GPX file adds heart rate, cadence, power and more precise data.',
    q4: 'Does the Android version use the same presets?', a4: 'Yes. Both versions use the same HUD layout file format (JSON). You can design a layout on your computer and load it on your phone, or vice versa. Some advanced Windows graphics effects don’t have an identical Android counterpart yet.',
    q5: 'Which encoder should I choose?', a5: 'On tested NVIDIA, AMD and Intel cards, the Native paths work best. On other cards, with unusual resolutions (e.g. vertical video) or when you want to pick a specific card, choose Generic — it is fully hardware-accelerated too.',
    q6: 'Will the export keep GoPro HDR?', a6: 'Yes — on backends that support it, HLG footage can be saved as HEVC Main10 HLG. The app does not convert HLG to SDR without proper tone mapping.',
    q7: 'Is audio kept and in sync after cuts?', a7: 'Yes. Audio comes straight from the original MP4 and is muxed during export (LIVE MUX). Video, HUD and audio use the same cut plan.',
    q8: 'What are the requirements?', a8: 'Windows 11 64-bit; for fast export, a graphics card or chip with hardware HEVC encoding (NVIDIA, AMD or Intel). The mobile version requires Android 8.0 or newer; available codecs depend on the phone.',
    q9: 'How do I update?', a9: 'You don’t have to do anything. The Windows version checks GitHub Releases in the background once a day and offers the update, and the Android version does the same at launch. Your layouts, presets and settings are kept.',
    q10: 'Does SportCamEvaluator need the source video?', a10: 'No. It assesses compression traces in the file itself. The score is a heuristic: do not equate it with VMAF or treat it as a measure of every aspect of picture quality. The program is still in production and has no official release yet.',

    ctaEyebrow: 'JOIN THE PROJECT',
    ctaTitle: 'Your next ride deserves a better video.',
    ctaDesc: 'Download SportCamHUD, follow the project and share your presets.',
    ctaDownload: 'Download for free', facebookButton: 'Follow on Facebook', coffee: 'Buy me a coffee',

    footerTagline: 'More data. More perspectives. Better videos from every ride.',
    footerHud: 'SPORTCAMHUD', footerProjects: 'PROJECTS', footerLinks: 'LINKS', coffeeLink: 'Buy me a coffee ↗', hudPrivacyLink: 'SportCamHUD - privacy', privacyLink: 'Privacy',
    footerMade: 'Built out of a passion for video and technology.', backToTop: 'Back to top ↑',

    legalEyebrow: 'ABOUT THIS WEBSITE', legalTitle: 'Privacy',
    legal1Title: 'What data do we collect?', legal1: 'This static website has no forms, analytics, advertising or third-party tracking scripts. The site does not set its own cookies.',
    legal2Title: 'Language preference', legal2: 'Your selected language is stored locally in browser localStorage so it persists between visits. The website does not send this preference to a server.',
    legal3Title: 'Hosting and logs', legal3: 'The hosting provider may technically process IP addresses and request metadata to deliver the site, maintain security and operate its service. The scope and retention period depend on the selected hosting provider.',
    legal4Title: 'External links', legal4: 'Links to GitHub, Facebook and buycoffee.to take you to external sites with privacy policies separate from this website.',
    legalBack: '← Back to home'
  };

  document.documentElement.classList.add('js');

  // Polish is the source language: capture it from the markup so both languages can be switched back and forth.
  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const pl = {};
  nodes.forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (!Object.prototype.hasOwnProperty.call(pl, key)) pl[key] = node.textContent;
  });
  const metaDesc = document.querySelector('meta[name="description"]');
  pl.pageTitle = document.title;
  pl.pageDescription = metaDesc ? metaDesc.getAttribute('content') : '';
  const isLegalPage = document.body.classList.contains('legal-body');
  const translations = {pl, en};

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
    nodes.forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(t, key)) node.textContent = t[key];
    });
    if (isLegalPage) {
      document.title = lang === 'pl' ? pl.pageTitle : `${en.legalTitle} — SportCam`;
    } else {
      document.title = t.pageTitle;
      if (metaDesc) metaDesc.setAttribute('content', t.pageDescription);
    }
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
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${Math.min(100, Math.max(0, window.scrollY / max * 100))}%`;
      framePending = false;
    };
    window.addEventListener('scroll', () => {
      if (!framePending) { framePending = true; requestAnimationFrame(updateProgress); }
    }, {passive: true});
    updateProgress();
  }

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fillBars(root) {
    root.querySelectorAll('.bar-fill[data-width]').forEach(bar => bar.classList.add(`w${bar.dataset.width}`));
  }

  function countUp(el) {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    if (!Number.isFinite(target) || reduceMotion) return;
    const start = performance.now();
    const duration = 1400;
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const targets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        fillBars(entry.target);
        entry.target.querySelectorAll('[data-count]').forEach(countUp);
        observer.unobserve(entry.target);
      });
    }, {rootMargin: '0px 0px -28px 0px', threshold: 0.07});
    targets.forEach(target => observer.observe(target));
  } else {
    targets.forEach(target => { target.classList.add('is-visible'); fillBars(target); });
  }
})();
