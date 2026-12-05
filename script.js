(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Hero montage ----------
  $("#hero-sub").textContent = SITE.tagline;

  // ---------- Archive note under the hero ----------
  // Change the wording by adding  archiveNote: "..."  to SITE in content.js ("" hides it).
  const note = SITE.archiveNote !== undefined ? SITE.archiveNote
    : "This site is a working archive of my photo and video work. The previews in each section are the highlights. Hit See all to digggg brah.";
  const hero = document.querySelector(".hero");
  if (note && hero) {
    const band = document.createElement("div");
    band.className = "archive-note";
    band.innerHTML = `<span class="archive-tag">The archive</span><p></p>`;
    band.querySelector("p").textContent = note;
    hero.after(band);
  }
  const montage = $("#montage");
  const bar = $("#montage-progress");
  const count = $("#montage-count");
  const slides = MONTAGE.map((m) => {
    let el;
    if (m.type === "video") {
      el = document.createElement("video");
      el.src = m.src;
      el.muted = true;
      el.playsInline = true;
      el.preload = "auto";
      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
    } else {
      el = document.createElement("img");
      el.src = m.src;
      el.alt = "";
    }
    el.className = "slide";
    montage.appendChild(el);
    return { el, type: m.type };
  });

  let si = -1, timer = null;
  function pad(n) { return String(n).padStart(2, "0"); }
  function nextSlide() {
    if (!slides.length) return;
    const prev = slides[si];
    si = (si + 1) % slides.length;
    const s = slides[si];
    if (prev) {
      prev.el.classList.remove("active");
      if (prev.type === "video") setTimeout(() => prev.el.pause(), 700);
    }
    // restart CSS animations (zoom on photos)
    s.el.classList.remove("active"); void s.el.offsetWidth; s.el.classList.add("active");
    montage.classList.remove("flash"); void montage.offsetWidth; montage.classList.add("flash");
    count.textContent = `${pad(si + 1)} / ${pad(slides.length)}  ${s.type === "video" ? "▶ VIDEO" : "■ PHOTO"}`;

    if (reduceMotion) return; // show first slide only

    let secs = SITE.montagePhotoSeconds || 4;
    if (s.type === "video") {
      s.el.currentTime = 0;
      s.el.play().catch(() => {});
      const max = SITE.montageVideoSeconds || 6;
      secs = isFinite(s.el.duration) && s.el.duration > 0 ? Math.min(s.el.duration, max) : max;
    }
    bar.style.transition = "none"; bar.style.width = "0%"; void bar.offsetWidth;
    bar.style.transition = `width ${secs}s linear`; bar.style.width = "100%";
    clearTimeout(timer);
    timer = setTimeout(nextSlide, secs * 1000);
  }
  nextSlide();
  // pause the montage when the tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { clearTimeout(timer); slides.forEach((s) => s.type === "video" && s.el.pause()); }
    else if (!reduceMotion) { si--; nextSlide(); }
  });

  // ---------- Photo sections ----------
  // Each section shows a short preview; clicking it opens the whole section.
  const SECTIONS = [
    { key: "photo", grid: "#gallery", sub: "#photo-sub", albums: ALBUMS.filter((a) => !a.section) },
    { key: "film", grid: "#film-gallery", sub: "#film-sub", albums: ALBUMS.filter((a) => a.section === "film") },
    { key: "photojournalism", grid: "#pj-gallery", sub: "#pj-sub", albums: ALBUMS.filter((a) => a.section === "photojournalism") }
  ];
  let visible = [];
  const previewCount = () => (window.innerWidth < 760 ? 4 : 8);

  const io = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.style.transitionDelay = `${(n++ % 6) * 70}ms`;
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
    : null;

  function caption(p) { return p.caption || ""; }

  function tileHTML(p, i) {
    return `
      <figure class="tile" data-i="${i}" data-src="${esc(p.src)}" tabindex="0">
        <img src="${esc(p.src)}" alt="${esc(caption(p))}" loading="lazy">
        <span class="tile-num">${String(i + 1).padStart(2, "0")}</span>
        ${p.caption ? `<figcaption><span>${esc(p.caption)}</span></figcaption>` : ""}
      </figure>`;
  }

  // Preview = the picks in HIGHLIGHTS (content.js) first, then the rest in order
  function previewList(sec) {
    const picks = (typeof HIGHLIGHTS !== "undefined" && HIGHLIGHTS[sec.key]) || [];
    const chosen = picks.map((src) => sec.photos.find((p) => p.src === src)).filter(Boolean);
    const rest = sec.photos.filter((p) => !chosen.includes(p));
    return [...chosen, ...rest].slice(0, previewCount());
  }

  function renderSection(sec, full) {
    const el = $(sec.grid);
    const list = full ? sec.list() : previewList(sec);
    if (sec.tags) {
      sec.tags.hidden = !full;
      sec.tags.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.id === (sec.filter || "")));
    }
    el.innerHTML = list.map(tileHTML).join("");
    el.classList.toggle("is-preview", !full);
    el.querySelectorAll(".tile").forEach((t) => { if (io) io.observe(t); else t.classList.add("in"); });
    sec.more.hidden = full || sec.photos.length <= list.length;
    sec.back.hidden = !full;
    document.dispatchEvent(new CustomEvent("grid:render", { detail: { key: sec.key, el } }));
  }

  SECTIONS.forEach((sec) => {
    sec.photos = sec.albums.flatMap((al) =>
      al.photos.map((p) => ({ ...p, folder: al.id, caption: p.caption || [al.title !== "Photos" && al.title !== "Film" ? al.title : "", al.place, al.year].filter(Boolean).join(", ") })));
    const el = $(sec.grid);
    const section = el.closest("section");
    sec.section = section;
    $(sec.sub).textContent = `${sec.photos.length} photos`;

    // Folder tags (only when a section has more than one folder)
    sec.filter = null;
    sec.list = () => {
      const al = sec.filter && sec.albums.find((a) => a.id === sec.filter);
      return al ? sec.photos.filter((p) => p.folder === al.id) : sec.photos;
    };
    const folders = sec.albums.filter((a) => a.photos.length);
    if (folders.length > 1) {
      sec.tags = document.createElement("div");
      sec.tags.className = "folder-tags";
      sec.tags.hidden = true;
      sec.tags.innerHTML = `<button type="button" data-id="">All</button>` +
        folders.map((a) => `<button type="button" data-id="${esc(a.id)}">${esc(a.title || a.year || a.id)}</button>`).join("");
      sec.tags.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        sec.filter = b.dataset.id || null;
        renderSection(sec, true);
      });
      el.before(sec.tags);
    }

    // "See all" tag under the preview
    sec.more = document.createElement("a");
    sec.more.className = "see-all";
    sec.more.href = `#view-${sec.key}`;
    sec.more.innerHTML = `<span>See all ${sec.photos.length} →</span>`;
    el.after(sec.more);

    // Back button shown in the full view
    sec.back = document.createElement("a");
    sec.back.className = "back";
    sec.back.href = `#${sec.key}`;
    sec.back.textContent = "← Back to all sections";
    section.querySelector(".section-head").after(sec.back);

    // Clicking the heading opens the section too
    const h2 = section.querySelector("h2");
    h2.classList.add("clickable");
    h2.addEventListener("click", () => { location.hash = `view-${sec.key}`; });

    el.addEventListener("click", (e) => {
      const t = e.target.closest(".tile");
      if (!t || document.body.classList.contains("reviewing")) return;
      if (el.classList.contains("is-preview")) { location.hash = `view-${sec.key}`; return; }
      visible = sec.list(); open(+t.dataset.i);
    });
    el.addEventListener("keydown", (e) => {
      const t = e.target.closest(".tile");
      if (!t || !(e.key === "Enter" || e.key === " ")) return;
      e.preventDefault();
      if (el.classList.contains("is-preview")) location.hash = `view-${sec.key}`;
      else { visible = sec.list(); open(+t.dataset.i); }
    });
    renderSection(sec, false);
  });

  let focused = null;
  function routeSections() {
    const m = location.hash.match(/^#view-([a-z-]+)$/);
    const sec = m && SECTIONS.find((s) => s.key === m[1]);
    if (sec) {
      if (focused && focused !== sec) renderSection(focused, false);
      focused = sec;
      document.body.classList.add("focus");
      SECTIONS.forEach((s) => s.section.classList.toggle("is-focus", s === sec));
      renderSection(sec, true);
      window.scrollTo(0, 0);
    } else if (focused) {
      focused.filter = null;
      renderSection(focused, false);
      focused = null;
      document.body.classList.remove("focus");
      SECTIONS.forEach((s) => s.section.classList.remove("is-focus"));
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", routeSections);
  routeSections();
  window.CHANOISM = { SECTIONS, renderSection };

  // ---------- Lightbox ----------
  const lb = $("#lightbox");
  let cur = 0;
  function show(i) {
    cur = (i + visible.length) % visible.length;
    const p = visible[cur];
    $("#lb-img").src = p.src;
    $("#lb-img").alt = caption(p);
    $("#lb-cap").textContent = `${caption(p)}   [${cur + 1}/${visible.length}]`;
  }
  function open(i) {
    show(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $(".lb-close").onclick = close;
  $(".lb-prev").onclick = () => show(cur - 1);
  $(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let tx = 0;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });

  // ---------- Videos ----------
  $("#videos").innerHTML = VIDEOS.map((v) => {
    let frame = `<div class="soon">COMING SOON</div>`;
    if (v.id && v.type === "youtube")
      frame = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    if (v.id && v.type === "vimeo")
      frame = `<iframe src="https://player.vimeo.com/video/${esc(v.id)}" title="${esc(v.title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    if (v.type === "file" && v.src)
      frame = `<video src="${esc(v.src)}" controls preload="metadata" playsinline${v.poster ? ` poster="${esc(v.poster)}"` : ""}></video>`;
    return `<article class="video"><div class="frame">${frame}</div><h3>${esc(v.title)}</h3><p>${esc(v.note || "")}</p></article>`;
  }).join("");

  // ---------- About / Contact ----------
  $("#bio").innerHTML = SITE.bio.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#exhibitions").innerHTML = SITE.exhibitions.map((x) => `<li>${esc(x)}</li>`).join("");
  $("#location").textContent = SITE.location;
  $("#featured").innerHTML = (SITE.featured || []).map((x) => `<li>${esc(x)}</li>`).join("");
  // ---------- Contact form (sends through Web3Forms) ----------
  const form = $("#contact-form");
  const status = $("#cf-status");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      status.className = "cf-status";
      if (!d.name.trim() || !d.message.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.trim())) {
        status.textContent = "Add your name, a valid email and a message.";
        status.classList.add("err"); return;
      }
      if (!SITE.formKey || SITE.formKey.includes("PASTE")) {
        status.textContent = "The form isn't connected yet. Message me on Instagram for now.";
        status.classList.add("err"); return;
      }
      const btn = form.querySelector(".cf-send");
      btn.disabled = true; status.textContent = "Sending…";
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SITE.formKey,
            subject: `chanoism.com: ${d.topic} from ${d.name.trim()}`,
            from_name: "chanoism.com",
            name: d.name.trim(), email: d.email.trim(), topic: d.topic, message: d.message.trim(),
            botcheck: d.botcheck ? true : ""
          })
        });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.success !== false) {
          form.reset(); status.textContent = "Sent. I'll get back to you soon."; status.classList.add("ok");
        } else throw new Error(j.message || "Send failed");
      } catch (err) {
        status.textContent = "That didn't go through. Try again, or message me on Instagram.";
        status.classList.add("err");
      } finally { btn.disabled = false; }
    });
  }

  $("#contact-links").innerHTML = SITE.contact
    .map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noopener"><span>${esc(c.label)}</span>${esc(c.text)} ↗</a>`)
    .join("");
  const ig = SITE.contact.find((c) => /insta/i.test(c.label));
  const fig = $("#footer-ig");
  if (fig) { if (ig) { fig.href = ig.url; fig.textContent = `${ig.text} ↗`; } else fig.remove(); }
  $("#year").textContent = new Date().getFullYear();

  // ---------- Mobile menu ----------
  const btn = $(".menu-btn");
  const links = $(".links");
  btn.addEventListener("click", () => {
    const o = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", o);
    btn.textContent = o ? "CLOSE" : "MENU";
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("open"); btn.textContent = "MENU"; }
  });
})();
