(function () {
  var root = document.documentElement;
  var storage = null;
  try {
    storage = window.localStorage || null;
  } catch (error) {
    storage = null;
  }
  var themeKey = "majuMagicTheme";
  var languageKey = "majuMagicLanguage";
  var savedTheme = storage ? storage.getItem(themeKey) : null;
  var savedLanguage = storage ? storage.getItem(languageKey) : null;
  if (savedTheme === "dark") root.classList.remove("light");
  else root.classList.add("light");
  if (savedLanguage !== "en") savedLanguage = "id";
  root.classList.toggle("lang-en", savedLanguage === "en");

  var idToEnText = {
    "Tentang": "About",
    "Karya": "Work",
    "Galeri": "Gallery",
    "Ganti tema": "Switch theme",
    "Karya pilihan": "Featured work",
    "Menjembatani bisnis dan teknologi": "Building bridges between business and code",
    "Tentang - Petualangan Titik Maju": "About - Petualangan Titik Maju",
    "Baca studi kasus": "Read case study",
    "Terbaru dari blog": "Latest from the blog",
    "Petualangan Titik Maju / 29 Juni 2026": "Petualangan Titik Maju / June 29, 2026",
    "Petualangan Titik Maju / 28 Juni 2026": "Petualangan Titik Maju / June 28, 2026",
    "Mulai cepat dengan sistem operasional .Maju": "Quick start with .Maju operational system",
    "Wawasan": "Insight",
    "Produk": "Product",
    "Lihat proyek": "View project",
    "Lihat tim": "View team",
    "Berlangganan kabar .Maju": "Subscribe to .Maju updates",
    "Berlangganan": "Subscribe",
    "© 2026 / Petualangan Titik Maju / Bangun bisnis Anda bersama .Maju": "© 2026 / Petualangan Titik Maju / Build your business with .Maju",
    "Pengantar": "Introduction",
    "Pengalaman kerja": "Work Experience",
    "Kajian": "Studies",
    "Keahlian teknis": "Technical skills",
    "Kontak": "Contact",
    "Indonesia": "Indonesia",
    "Produk Digital": "Digital Product",
    "Studio Produk Digital": "Digital Product Studio",
    "Surel": "Email",
    "Jadwalkan diskusi": "Schedule a call",
    "Lembar kontak": "Contact sheet",
    "Ceritakan kebutuhan ERP, HRIS, POS, marketplace, atau aplikasi kustom. Tim .Maju akan menyiapkan arahan awal yang paling relevan.": "Tell us what you need for ERP, HRIS, POS, marketplace, or a custom app. The .Maju team will prepare the most relevant initial direction.",
    "Pilihan kontak": "Contact options",
    "Respons cepat": "Fast response",
    "Lihat studi kasus": "View case studies",
    "Nama": "Name",
    "Nama Anda": "Your name",
    "Email atau WhatsApp": "Email or WhatsApp",
    "Kebutuhan": "Need",
    "Contoh: butuh ERP inventori, POS retail, atau HRIS payroll": "Example: need inventory ERP, retail POS, or HRIS payroll",
    "Kirim ringkasan": "Send summary",
    "Terima kasih, ringkasan diskusi sudah dicatat.": "Thank you, the discussion summary has been recorded.",
    "2022 - Sekarang": "2022 - Present",
    "Implementasi ERP, POS, dan HRIS": "ERP, POS, and HRIS implementation",
    "Sistem desktop dan Android kustom": "Custom desktop and Android systems",
    "Desain software operasional": "Operational software design",
    "Otomasi bisnis": "Business automation",
    "Akuntansi, stok, pembelian, produksi": "Accounting, stock, purchasing, production",
    "Retail, outlet, printer thermal, katalog": "Retail, outlet, thermal printer, catalog",
    "Absensi, payroll, face recognition": "Attendance, payroll, face recognition",
    "Aplikasi Kustom": "Custom Apps",
    "Karya - Petualangan Titik Maju": "Projects - Petualangan Titik Maju",
    "HRIS untuk operasional SDM": "HRIS for people operations",
    "Jadwalkan": "Schedule",
    "Catatan tentang bisnis dan teknologi...": "Writing about business and tech...",
    "Mulai cepat dengan Magic Portfolio operasional": "Quick start with operational Magic Portfolio",
    "Mengaktifkan atau menonaktifkan halaman sesuai kebutuhan bisnis": "Enable or disable pages for business needs",
    "Petualangan Titik Maju / 27 Juni 2026": "Petualangan Titik Maju / June 27, 2026",
    "Desain": "Design",
    "Berlangganan Newsletter .Maju": "Subscribe to .Maju Newsletter",
    "Kabar mingguan tentang kreativitas, engineering, dan operasional bisnis digital.": "My weekly newsletter about creativity, engineering, and digital business operations.",
    "Berlangganan buletin .Maju": "Subscribe to .Maju Newsletter",
    "Alur kerja digital untuk mengurangi input ganda dan mempercepat keputusan manajemen.": "Digital workflow to reduce duplicate input and speed up management decisions.",
    "Tulisan sebelumnya": "Earlier posts",
    "26 Juni 2026": "June 26, 2026",
    "25 Juni 2026": "June 25, 2026",
    "24 Juni 2026": "June 24, 2026",
    "Menggunakan komponen kustom di dashboard operasional": "Using custom components in operational dashboards",
    "Membuat, mengedit, dan menghapus modul bisnis": "Create, edit, and delete business modules",
    "Pengaturan SEO untuk halaman produk bisnis": "SEO settings for business product pages",
    "Panduan": "Guide",
    "Semua": "All",
    "Operasional": "Operations",
    "Perdagangan": "Commerce",
    "Aplikasi": "Apps",
    "Galeri - Petualangan Titik Maju": "Gallery - Petualangan Titik Maju",
    "Dashboard ERP": "ERP dashboard",
    "Katalog marketplace": "Marketplace catalog",
    "Suite Jualan.Kita": "Jualan.Kita suite",
    "Suite produk Jualan.Kita": "Jualan.Kita product suite",
    "Pintasan produk katalog": "Katalog product shortcut",
    "Analitik POS": "POS analytics",
    "Ringkasan keuangan Pajak.ku": "Pajak.ku finance summary",
    "Keuangan Pajak.ku": "Pajak.ku finance",
    "Operasional belajar IQ.ku": "IQ.ku learning operations",
    "Operasional IQ.ku": "IQ.ku operations",
    "Item galeri": "Gallery item"
  };
  var enToIdText = {};
  Object.keys(idToEnText).forEach(function (idText) {
    enToIdText[idToEnText[idText]] = idText;
  });

  function swapTextValue(raw, dictionary) {
    var text = raw.trim();
    if (!text || !dictionary[text]) return raw;
    var leading = raw.match(/^\s*/)[0];
    var trailing = raw.match(/\s*$/)[0];
    return leading + dictionary[text] + trailing;
  }

  function translateTextNodes(dictionary) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      node.nodeValue = swapTextValue(node.nodeValue, dictionary);
    });
  }

  function translateAttributes(dictionary) {
    document.querySelectorAll("[placeholder],[aria-label],[data-title],title").forEach(function (element) {
      ["placeholder", "aria-label", "data-title"].forEach(function (attr) {
        if (!element.hasAttribute(attr)) return;
        element.setAttribute(attr, swapTextValue(element.getAttribute(attr) || "", dictionary));
      });
    });
    document.title = swapTextValue(document.title, dictionary);
  }

  function applyLanguage(language) {
    var dictionary = language === "en" ? idToEnText : enToIdText;
    root.lang = language;
    root.classList.toggle("lang-en", language === "en");
    translateTextNodes(dictionary);
    translateAttributes(dictionary);
    document.querySelectorAll(".language-toggle").forEach(function (button) {
      button.textContent = language === "en" ? "EN" : "ID";
      button.setAttribute("aria-label", language === "en" ? "Change language to Indonesian" : "Ganti bahasa ke Inggris");
    });
  }

  function latestAsset(src) {
    return (src || "")
      .replace(/assets\/(maju-operations|maju-hris|maju-pos|maju-marketplace)\.png(?:\?v=\d+)?/g, "assets/$1.webp?v=20260630")
      .replace(/assets\/(maju-operations|maju-hris|maju-pos|maju-marketplace)\.webp(?:\?v=\d+)?/g, "assets/$1.webp?v=20260630")
      .replace(/assets\/(logo-transparent|akun-ku-icon|user-icon)\.png(?:\?v=\d+)?/g, "assets/$1.webp?v=20260630")
      .replace(/assets\/(logo-transparent|akun-ku-icon|user-icon)\.webp(?:\?v=\d+)?/g, "assets/$1.webp?v=20260630")
      .replace(/assets\/pajak-ku\.(?:png|webp)(?:\?v=\d+)?/g, "assets/pajak-ku-logo.png")
      .replace(/assets\/iq-ku\.(?:png|webp)(?:\?v=\d+)?/g, "assets/iq-ku-logo.png")
      .replace(/assets\/(?:jualan-kita|jualan-kita-icon)\.(?:png|webp)(?:\?v=\d+)?/g, "assets/marketplace-logo.png")
      .replace(/assets\/(?:jualan-kita-border|marketplace-toggle-logo)\.png(?:\?v=\d+)?/g, "assets/marketplace-logo.png");
  }

  var clock = document.querySelector(".clock");
  var clockFormatter = clock ? new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }) : null;
  function setClock() {
    if (!clock) return;
    clock.textContent = clockFormatter.format(new Date()).replace(/\./g, ":");
  }
  if (clock) {
    setClock();
    setInterval(setClock, 1000);
  }

  var page = document.body.dataset.page || "home";
  document.querySelectorAll(".magic-nav a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if ((page === "home" && href === "index.html") || href.indexOf(page + ".html") >= 0) {
      link.classList.add("active");
    }
  });

  document.querySelectorAll(".theme-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      root.classList.toggle("light");
      if (storage) {
        storage.setItem(themeKey, root.classList.contains("light") ? "light" : "dark");
      }
    });
  });

  document.querySelectorAll(".theme-toggle").forEach(function (button) {
    var languageButton = document.createElement("button");
    languageButton.className = "language-toggle";
    languageButton.type = "button";
    languageButton.textContent = savedLanguage === "en" ? "EN" : "ID";
    languageButton.setAttribute("aria-label", savedLanguage === "en" ? "Change language to Indonesian" : "Ganti bahasa ke Inggris");
    button.parentNode.insertBefore(languageButton, button);
    languageButton.addEventListener("click", function () {
      savedLanguage = savedLanguage === "en" ? "id" : "en";
      if (storage) storage.setItem(languageKey, savedLanguage);
      applyLanguage(savedLanguage);
    });
  });

  if (page === "home" && storage) {
    var homeTextKey = "majuHomeContent";
    var homeImageKey = "majuHomeImages";
    var adminKey = "majuHomeSuperadmin";
    var editing = false;
    var editableItems = Array.from(document.querySelectorAll("[data-edit]"));
    var editableImages = Array.from(document.querySelectorAll("[data-home-image]"));
    var savedText = {};
    var savedImages = {};
    try {
      savedText = JSON.parse(storage.getItem(homeTextKey) || "{}");
      savedImages = JSON.parse(storage.getItem(homeImageKey) || "{}");
    } catch (error) {
      savedText = {};
      savedImages = {};
    }
    editableItems.forEach(function (item) {
      var key = item.dataset.edit;
      if (!item.dataset.defaultText) item.dataset.defaultText = item.innerHTML.trim();
      if (savedText[key]) item.innerHTML = savedText[key];
    });
    editableImages.forEach(function (image) {
      var key = image.dataset.homeImage;
      if (!image.dataset.defaultSrc) image.dataset.defaultSrc = image.getAttribute("src") || "";
      if (savedImages[key]) image.setAttribute("src", latestAsset(savedImages[key]));
    });

    var toggle = document.createElement("button");
    toggle.className = "home-admin-toggle";
    toggle.type = "button";
    toggle.innerHTML = "<span></span>Edit Beranda";
    document.body.appendChild(toggle);

    var loginOverlay = document.createElement("div");
    loginOverlay.className = "home-login-overlay";
    loginOverlay.innerHTML = '<div class="home-login-modal"><div class="home-login-bg"><img src="assets/login-bg.webp" alt="Login" /><div class="home-login-content"><img class="lock-icon" src="assets/login-icon-putih.png" alt=".Maju"><h2>Akses Superadmin</h2><div class="sub">Masukkan password untuk mengedit Beranda</div><div class="field"><input type="password" id="homeAdminPwd" placeholder="Password"></div><div class="error-msg" id="homeLoginError"></div><div class="login-actions"><button class="btn-login" type="button" data-home-login="submit">Masuk</button><button class="btn-login-cancel" type="button" data-home-login="cancel">Batal</button></div></div></div></div>';
    document.body.appendChild(loginOverlay);

    var bar = document.createElement("div");
    bar.className = "home-editbar";
    bar.innerHTML = '<button type="button" data-home-action="done">Selesai</button><button type="button" data-home-action="reset" class="danger">Reset</button>';
    document.body.appendChild(bar);

    function saveHomeContent() {
      var nextText = {};
      var nextImages = {};
      editableItems.forEach(function (item) {
        nextText[item.dataset.edit] = item.innerHTML.trim();
      });
      editableImages.forEach(function (image) {
        nextImages[image.dataset.homeImage] = image.getAttribute("src") || "";
      });
      storage.setItem(homeTextKey, JSON.stringify(nextText));
      storage.setItem(homeImageKey, JSON.stringify(nextImages));
    }

    function setEditing(active) {
      editing = active;
      document.body.classList.toggle("home-editing", active);
      bar.classList.toggle("open", active);
      toggle.style.display = active ? "none" : "inline-flex";
      editableItems.forEach(function (item) {
        item.contentEditable = active ? "true" : "false";
        item.spellcheck = false;
      });
      if (active) {
        editableItems[0]?.focus();
      } else {
        saveHomeContent();
      }
    }

    function openHomeLogin() {
      loginOverlay.classList.add("open");
      var input = loginOverlay.querySelector("#homeAdminPwd");
      var error = loginOverlay.querySelector("#homeLoginError");
      if (input) {
        input.value = "";
        input.classList.remove("error");
        setTimeout(function () { input.focus(); }, 80);
      }
      if (error) error.textContent = "";
    }

    function closeHomeLogin() {
      loginOverlay.classList.remove("open");
    }

    function submitHomeLogin() {
      var input = loginOverlay.querySelector("#homeAdminPwd");
      var error = loginOverlay.querySelector("#homeLoginError");
      if (input && input.value === "171289") {
        storage.setItem(adminKey, "1");
        closeHomeLogin();
        setEditing(true);
        return;
      }
      if (input) {
        input.classList.add("error");
        setTimeout(function () { input.classList.remove("error"); }, 420);
      }
      if (error) error.textContent = "Password yang Anda masukkan salah!";
    }

    toggle.addEventListener("click", function () {
      if (storage.getItem(adminKey) !== "1") {
        openHomeLogin();
        return;
      }
      setEditing(true);
    });

    loginOverlay.addEventListener("click", function (event) {
      if (event.target === loginOverlay || event.target.dataset.homeLogin === "cancel") closeHomeLogin();
      if (event.target.dataset.homeLogin === "submit") submitHomeLogin();
    });

    loginOverlay.querySelector("#homeAdminPwd").addEventListener("keydown", function (event) {
      if (event.key === "Enter") submitHomeLogin();
      if (event.key === "Escape") closeHomeLogin();
    });

    bar.addEventListener("click", function (event) {
      var action = event.target && event.target.dataset.homeAction;
      if (action === "done") setEditing(false);
      if (action === "reset") {
        if (!window.confirm("Reset semua teks dan gambar Beranda ke default?")) return;
        storage.removeItem(homeTextKey);
        storage.removeItem(homeImageKey);
        editableItems.forEach(function (item) { item.innerHTML = item.dataset.defaultText || item.innerHTML; });
        editableImages.forEach(function (image) { image.setAttribute("src", image.dataset.defaultSrc || image.getAttribute("src") || ""); });
        setEditing(false);
      }
    });

    editableItems.forEach(function (item) {
      item.addEventListener("blur", function () {
        if (editing) saveHomeContent();
      });
      item.addEventListener("click", function (event) {
        if (editing && (item.closest("a") || item.closest("button"))) event.preventDefault();
      });
    });

    editableImages.forEach(function (image) {
      image.addEventListener("click", function (event) {
        if (!editing) return;
        event.preventDefault();
        event.stopPropagation();
        var current = image.getAttribute("src") || "";
        var next = window.prompt("Masukkan path/URL gambar baru:", current);
        if (!next) return;
        image.setAttribute("src", latestAsset(next.trim()));
        saveHomeContent();
      });
    });
  }

  function openImageAdminLogin(config, onSuccess) {
    var overlay = document.createElement("div");
    overlay.className = "home-login-overlay open";
    overlay.innerHTML = '<div class="home-login-modal"><div class="home-login-bg"><img src="assets/login-bg.webp" alt="Login" /><div class="home-login-content"><img class="lock-icon" src="assets/login-icon-putih.png" alt=".Maju"><h2>Akses Superadmin</h2><div class="sub">' + config.loginCopy + '</div><div class="field"><input type="password" id="imageAdminPwd" placeholder="Password"></div><div class="error-msg" id="imageLoginError"></div><div class="login-actions"><button class="btn-login" type="button" data-image-login="submit">Masuk</button><button class="btn-login-cancel" type="button" data-image-login="cancel">Batal</button></div></div></div></div>';
    document.body.appendChild(overlay);
    var input = overlay.querySelector("#imageAdminPwd");
    var error = overlay.querySelector("#imageLoginError");

    function close() {
      overlay.remove();
    }

    function submit() {
      if (input && input.value === "171289") {
        if (storage) storage.setItem("majuHomeSuperadmin", "1");
        close();
        onSuccess();
        return;
      }
      if (input) {
        input.classList.add("error");
        setTimeout(function () { input.classList.remove("error"); }, 420);
      }
      if (error) error.textContent = "Password yang Anda masukkan salah!";
    }

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target.dataset.imageLogin === "cancel") close();
      if (event.target.dataset.imageLogin === "submit") submit();
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") submit();
      if (event.key === "Escape") close();
    });
    setTimeout(function () { input.focus(); }, 80);
  }

  function setGalleryImage(item, src) {
    var cleanSrc = latestAsset(src);
    item.dataset.customImage = cleanSrc;
    item.style.backgroundImage = 'linear-gradient(180deg,rgba(0,0,0,.04),rgba(0,0,0,.38)),url("' + cleanSrc.replace(/"/g, "%22") + '")';
  }

  function setupImageAdmin(config) {
    if (!storage || page !== config.page) return;
    var items = Array.from(document.querySelectorAll(config.selector));
    if (!items.length) return;
    var saved = {};
    var editingImages = false;
    try {
      saved = JSON.parse(storage.getItem(config.storageKey) || "{}");
    } catch (error) {
      saved = {};
    }

    items.forEach(function (item) {
      var key = item.dataset[config.dataName];
      if (config.type === "gallery") {
        item.dataset.defaultCustomImage = "";
        if (saved[key]) setGalleryImage(item, saved[key]);
      } else {
        item.dataset.defaultSrc = item.getAttribute("src") || "";
        if (saved[key]) item.setAttribute("src", latestAsset(saved[key]));
      }
    });

    var toggle = document.createElement("button");
    toggle.className = "home-admin-toggle image-admin-toggle";
    toggle.type = "button";
    toggle.innerHTML = "<span></span>" + config.toggleLabel;
    document.body.appendChild(toggle);

    var bar = document.createElement("div");
    bar.className = "home-editbar image-editbar";
    bar.innerHTML = '<button type="button" data-image-action="done">Selesai</button><button type="button" data-image-action="reset" class="danger">Reset Foto</button>';
    document.body.appendChild(bar);

    function saveImages() {
      var next = {};
      items.forEach(function (item) {
        var key = item.dataset[config.dataName];
        next[key] = config.type === "gallery" ? (item.dataset.customImage || "") : (item.getAttribute("src") || "");
      });
      storage.setItem(config.storageKey, JSON.stringify(next));
    }

    function setEditingImages(active) {
      editingImages = active;
      document.body.classList.toggle(config.editingClass, active);
      bar.classList.toggle("open", active);
      toggle.style.display = active ? "none" : "inline-flex";
      if (!active) saveImages();
    }

    function requestImage(item) {
      var current = config.type === "gallery" ? (item.dataset.customImage || "") : (item.getAttribute("src") || "");
      var next = window.prompt("Masukkan path/URL foto baru:", current);
      if (!next) return;
      if (config.type === "gallery") {
        setGalleryImage(item, next.trim());
      } else {
        item.setAttribute("src", latestAsset(next.trim()));
      }
      saveImages();
    }

    toggle.addEventListener("click", function () {
      if (storage.getItem("majuHomeSuperadmin") !== "1") {
        openImageAdminLogin(config, function () { setEditingImages(true); });
        return;
      }
      setEditingImages(true);
    });

    bar.addEventListener("click", function (event) {
      var action = event.target && event.target.dataset.imageAction;
      if (action === "done") setEditingImages(false);
      if (action === "reset") {
        if (!window.confirm("Reset semua foto " + config.resetLabel + " ke default?")) return;
        storage.removeItem(config.storageKey);
        items.forEach(function (item) {
          if (config.type === "gallery") {
            item.dataset.customImage = "";
            item.style.backgroundImage = "";
          } else {
            item.setAttribute("src", item.dataset.defaultSrc || item.getAttribute("src") || "");
          }
        });
        setEditingImages(false);
      }
    });

    items.forEach(function (item) {
      item.addEventListener("click", function (event) {
        if (!editingImages) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.stopImmediatePropagation) event.stopImmediatePropagation();
        requestImage(item);
      });
    });
  }

  setupImageAdmin({
    page: "work",
    selector: "[data-work-image]",
    dataName: "workImage",
    storageKey: "majuWorkImages",
    editingClass: "work-editing",
    toggleLabel: "Edit Foto Karya",
    resetLabel: "Karya",
    loginCopy: "Masukkan password untuk mengganti foto Karya",
    type: "image"
  });

  setupImageAdmin({
    page: "gallery",
    selector: "[data-gallery-image]",
    dataName: "galleryImage",
    storageKey: "majuGalleryImages",
    editingClass: "gallery-editing",
    toggleLabel: "Edit Foto Galeri",
    resetLabel: "Galeri",
    loginCopy: "Masukkan password untuk mengganti foto Galeri",
    type: "gallery"
  });

  applyLanguage(savedLanguage);

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  var spotlight = document.querySelector(".spotlight");
  var spotX = 0;
  var spotY = 0;
  var spotFrame = 0;
  if (spotlight && finePointer && !reduceMotion) {
    window.addEventListener("pointermove", function (event) {
      spotX = event.clientX;
      spotY = event.clientY;
      if (spotFrame) return;
      spotFrame = requestAnimationFrame(function () {
        spotlight.style.transform = "translate3d(" + (spotX - 272) + "px," + (spotY - 272) + "px,0)";
        spotFrame = 0;
      });
    }, { passive: true });
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el, index) {
    el.style.transitionDelay = Math.min(index * 70, 360) + "ms";
    observer.observe(el);
  });

  if (!reduceMotion && finePointer) document.querySelectorAll(".tilt-card").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "perspective(900px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg) translateY(-2px)";
    });
    card.addEventListener("pointerleave", function () {
      card.style.transform = "";
    });
  });

  if (!reduceMotion && finePointer) document.querySelectorAll(".magnetic").forEach(function (item) {
    item.addEventListener("pointermove", function (event) {
      var rect = item.getBoundingClientRect();
      var x = (event.clientX - rect.left - rect.width / 2) * 0.08;
      var y = (event.clientY - rect.top - rect.height / 2) * 0.08;
      item.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    });
    item.addEventListener("pointerleave", function () {
      item.style.transform = "";
    });
  });

  var lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    var art = lightbox.querySelector(".lightbox-art");
    var label = lightbox.querySelector("p");
    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        art.className = "lightbox-art " + Array.from(item.classList).filter(function (name) { return name.indexOf("thumb-") === 0; }).join(" ");
        art.style.backgroundImage = item.dataset.customImage ? item.style.backgroundImage : "";
        label.textContent = item.dataset.title || (savedLanguage === "en" ? "Gallery item" : "Item galeri");
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox || event.target.tagName === "BUTTON") {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
      }
    });
    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape") lightbox.classList.remove("open");
    });
  }

  var galleryButtons = document.querySelectorAll(".gallery-toolbar button");
  if (galleryButtons.length) {
    galleryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.dataset.filter || "all";
        galleryButtons.forEach(function (item) { item.classList.toggle("active", item === button); });
        document.querySelectorAll(".gallery-item").forEach(function (item) {
          item.classList.toggle("is-hidden", filter !== "all" && item.dataset.filter !== filter);
        });
      });
    });
  }
})();
