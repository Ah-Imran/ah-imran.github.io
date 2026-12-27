/* Page behaviour. Content comes from content.js, markup from components.js. */
{
  const $ = id => document.getElementById(id), C = window.CONTENT;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const put = (id, html) => { $(id).innerHTML = html; };

  /* ---- Render ---- */
  const P = C.profile, pic = `<img src="${UI.esc(P.photo)}" alt="Akbor Hussain Imran">`;
  put("me", pic); put("face", pic.replace(/alt="[^"]*"/, 'alt=""'));
  put("do-list", C.whatIDo.map(UI.pane).join(""));
  put("focus", UI.strip(C.focus));
  put("deck", C.services.map(UI.service).join(""));
  put("dots", C.services.map((s, i) => `<button type="button" data-i="${i}" aria-label="${UI.esc(s.title)}"></button>`).join(""));
  put("tracks", C.skills.map(UI.track).join(""));
  put("steps", C.process.map(UI.step).join(""));
  $("kinds").insertAdjacentHTML("beforeend", C.kinds.map(UI.kind).join(""));
  if (C.roles.length) { $("experience").hidden = false; put("roles", C.roles.map(UI.role).join("")); }
  if (C.testimonials.length) { $("testimonials").hidden = false; put("reviews", UI.wall(C.testimonials, calm)); if (calm || C.testimonials.length < 3) $("hush").hidden = true; }
  const icon = {
    chat: '<path d="M3.500 20.500l1.300-4.400a8.500 8.500 0 1 1 3.300 3.200z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.8-1.700-2.100-1.100-.9.900a5 5 0 0 1-2.400-2.400l.9-.9L10.700 7.700z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v6M8 7.500v.01M12 17v-6M12 13.500a2.300 2.300 0 0 1 4.500 0V17"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.500l8 6 8-6"/>'
  };
  put("find", UI.find("LinkedIn", P.linkedin.url, icon.linkedin) + UI.find("Email", "mailto:" + P.email, icon.mail) + UI.find("WhatsApp", P.whatsapp.url, icon.chat));
  put("ways", UI.way("Email", P.email, "mailto:" + P.email) + UI.way("WhatsApp", P.whatsapp.label, P.whatsapp.url) + UI.way("LinkedIn", P.linkedin.label, P.linkedin.url));

  /* ---- Hero: hanging ID card (js/id-card.js) ---- */
  const card = window.IDCard?.($("badge"), { calm });
  if (card) $("flip").addEventListener("click", card.flip);
  else { $("badge").innerHTML = '<img src="assets/id-card.webp" alt="ID card of Akbor Hussain Imran, eLearning Developer">'; $("flip").hidden = true; }

  /* ---- Hero: the line that types itself ---- */
  if (!calm) {
    const el = $("typed"), words = C.typed; let w = 0, n = words[0].length, back = true;
    const tick = () => {
      n += back ? -1 : 1; el.textContent = words[w].slice(0, n) || "\u200b"; let wait = back ? 32 : 68;
      if (!back && n === words[w].length) { back = true; wait = 2200; } else if (back && n <= 0) { back = false; w = (w + 1) % words.length; wait = 260; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2600);
  }

  /* ---- Background dust ---- */
  { const cv = $("dust"), g = cv.getContext("2d"); let W, H, dots = [], id = 0;
    const paint = () => { g.clearRect(0, 0, W, H); const sy = scrollY; for (const d of dots) { d.y -= d.v; d.x += Math.sin(d.y * .01 + d.p) * .12; if (d.y < -4) d.y = H + 4; const y = ((d.y - sy * d.z) % H + H) % H; g.globalAlpha = d.a * (.6 + .4 * Math.sin(d.y * .03 + d.p)); g.fillStyle = d.c; g.beginPath(); g.arc(d.x, y, d.r, 0, 7); g.fill(); } };
    const loop = () => { paint(); id = document.hidden ? 0 : requestAnimationFrame(loop); };
    const fit = () => { const k = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * k; cv.height = H * k; g.scale(k, k);
      dots = Array.from({ length: Math.min(110, W * H / 11000) | 0 }, () => { const z = Math.random(); return { x: Math.random() * W, y: Math.random() * H, z: .04 + z * .2, r: .4 + z * z * 1.2, v: .05 + z * .16, a: .15 + z * .5, p: Math.random() * 6, c: Math.random() < .35 ? "#fb923c" : "#fff" }; }); paint(); };
    let lastW = 0; addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; fit(); } }); lastW = innerWidth; fit();
    if (!calm) { loop(); document.addEventListener("visibilitychange", () => { if (!document.hidden && !id) loop(); }); } }

  /* ---- Numbers count up when they come into view ---- */
  if (!calm) { const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; seen.unobserve(e.target);
    const el = e.target, end = +el.dataset.n, t0 = performance.now();
    const step = now => { const t = Math.min(1, Math.max(0, (now - t0) / 1500)); el.textContent = Math.round(end * (1 - (1 - t) ** 4)).toLocaleString("en") + "+"; if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  })); document.querySelectorAll("[data-n]").forEach(el => seen.observe(el)); }

  /* ---- Tiles light up under the pointer ---- */
  if (!calm && matchMedia("(hover: hover)").matches)
    document.addEventListener("pointermove", e => { const t = e.target.closest?.(".tile"); if (!t) return; const b = t.getBoundingClientRect(); t.style.setProperty("--x", e.clientX - b.left + "px"); t.style.setProperty("--y", e.clientY - b.top + "px"); });

  /* ---- What I Do: one open panel. Point, tap, or press Enter on another to open it ---- */
  {
    const panes = [...$("do-list").children]; let wait;
    const open = p => panes.forEach(x => { x.classList.toggle("on", x === p); x.querySelector("button").setAttribute("aria-expanded", x === p); });
    panes.forEach(p => {
      p.addEventListener("click", () => { clearTimeout(wait); open(p); });
      p.addEventListener("pointerenter", e => { clearTimeout(wait); if (e.pointerType === "mouse" && innerWidth > 1000) wait = setTimeout(open, 90, p); });
      p.addEventListener("pointerleave", () => clearTimeout(wait));
    });
  }

  /* ---- Services: a deck of cards. It moves by itself; arrows, dots, keys, swipe, or a click on any card work too ---- */
  {
    const deck = $("deck"), cards = [...deck.children], dots = [...$("dots").children], n = cards.length; let at = 0;
    const lay = () => {
      const W = deck.clientWidth, small = W < 1000, w = cards[0].offsetWidth;
      const x = small ? [0, w * .8, w * 1.1, w * 1.1] : [0, 238, 404, 562], y = small ? [0, 26, 40, 40] : [0, 8, 34, 82];
      cards.forEach((c, i) => {
        let d = (i - at + n) % n; if (d > n / 2) d -= n; const a = Math.min(Math.abs(d), 3), s = Math.sign(d);
        c.style.transform = `translate(${s * x[a]}px,${y[a]}px) rotate(${d * (small ? 4 : 5)}deg) scale(${a ? .74 : 1})`;
        c.style.zIndex = 9 - a; c.style.pointerEvents = small && a > 1 ? "none" : ""; c.style.opacity = a > (small ? 1 : W < 1200 ? 2 : 3) ? 0 : 1; c.dataset.side = s; c.toggleAttribute("data-far", a > 1); a ? c.setAttribute("aria-hidden", "true") : c.removeAttribute("aria-hidden");
      });
      dots.forEach((b, i) => i === at ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
    };
    const go = (i, say = true) => { at = (i + n) % n; lay(); if (say) $("deck-say").textContent = `${C.services[at].title}. ${C.services[at].about}`; };
    $("deck-prev").addEventListener("click", () => go(at - 1)); $("deck-next").addEventListener("click", () => go(at + 1));
    $("dots").addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); });
    deck.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(at + (e.key === "ArrowRight" ? 1 : -1)); } });
    /* Moves on by itself while on screen. Waits while someone reads the front card, drags, or is on the deck with the keyboard */
    if (!calm) {
      let timer = 0, seen = false, hold = false; const area = deck.parentElement;
      const plan = (wait = 3600) => { clearTimeout(timer); if (seen && !hold) timer = setTimeout(() => { if (!document.hidden && x0 === null && !area.querySelector(":focus-visible")) go(at + 1, false); plan(); }, wait); };
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(2200); }, { threshold: .4 }).observe(deck);
      deck.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const h = cards.indexOf(e.target.closest(".svc")) === at; if (h !== hold) { hold = h; plan(); } });
      deck.addEventListener("pointerleave", () => { if (hold) { hold = false; plan(); } });
      ["click", "keydown", "pointerup"].forEach(n => area.addEventListener(n, () => plan(6000)));
    }
    let x0 = null, moved = false;
    deck.addEventListener("pointerdown", e => { x0 = e.clientX; moved = false; });
    addEventListener("pointerup", e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { moved = true; go(at + (d < 0 ? 1 : -1)); } });
    addEventListener("pointercancel", () => { x0 = null; });
    deck.addEventListener("click", e => { const i = cards.indexOf(e.target.closest(".svc")); if (i >= 0 && !moved && i !== at) go(i); });
    new ResizeObserver(lay).observe(deck); go(0, false); requestAnimationFrame(() => requestAnimationFrame(() => deck.classList.add("ready")));
  }

  /* ---- Skills: the playhead runs along the timeline once, then rests. It follows the mouse ---- */
  if (!calm) {
    const box = $("time"), head = $("playhead"), clips = [...box.querySelectorAll("li")]; let id = 0, at = 0, to = null, last = 0, L = 0, R = 1, spots = [], done = false;
    const show = () => { const x = L + at * (R - L); head.style.transform = `translateX(${x}px)`; clips.forEach((c, i) => c.classList.toggle("on", x >= spots[i][0] && x <= spots[i][1])); };
    const measure = () => { const b = box.getBoundingClientRect(), r = box.querySelector(".ruler").getBoundingClientRect(); L = r.left - b.left; R = Math.max(L + 1, r.right - b.left); spots = clips.map(c => { const q = c.getBoundingClientRect(); return [q.left - b.left, q.right - b.left]; }); show(); };
    const run = now => { const dt = Math.min(50, now - last); last = now; id = 0;
      if (to !== null) { at += (to - at) * Math.min(1, dt / 90); if (Math.abs(to - at) < .0005) at = to; } else if (!done) { at = Math.min(1, at + dt / 11000); done = at === 1; }
      show(); if (to !== null ? at !== to : !done) wake(); };
    const wake = () => { if (!id) id = requestAnimationFrame(run); };
    new ResizeObserver(measure).observe(box); document.fonts?.ready.then(measure);
    box.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; to = Math.max(0, Math.min(1, (e.clientX - box.getBoundingClientRect().left - L) / (R - L))); done = true; if (!id) last = performance.now(); wake(); });
    box.addEventListener("pointerleave", () => { to = null; });
    new IntersectionObserver(([e]) => { cancelAnimationFrame(id); id = 0; if (e.isIntersecting && !done) { last = performance.now(); wake(); } }, { threshold: .4 }).observe(box);
  }

  /* ---- Process: the line draws itself and each step lights up ---- */
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $("steps").classList.add("go"); o.disconnect(); } }, { threshold: .35 }).observe($("steps"));

  /* ---- Header ---- */
  const nav = $("nav"), menu = $("menu");
  const toggle = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
  menu.addEventListener("click", () => toggle(!nav.classList.contains("open")));
  nav.addEventListener("click", e => e.target.closest("a") && toggle(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); menu.focus(); } });
  /* The menu marks the section in the middle of the screen; the round button goes back to the top */
  /* ---- Back to top: the rocket takes off while the page scrolls up ---- */
  $("up").addEventListener("click", e => { const b = e.currentTarget; if (document.body.classList.contains("on-type")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; b.classList.add("go"); setTimeout(() => b.classList.remove("go", "show"), 1120); });
  const parts = [...document.querySelectorAll("main section")], up = $("up"), narrow = matchMedia("(max-width: 1180px)"); let tick = 0, was = 0;
  const place = () => { tick = 0; const y = scrollY, end = y + innerHeight > document.documentElement.scrollHeight - 40, line = innerHeight * .46;
    let here = parts[0]; for (const s of parts) if (s.offsetHeight && s.getBoundingClientRect().top <= line) here = s;
    const id = document.body.classList.contains("on-type") ? "portfolio" : end ? "contact" : here.id === "what-i-do" ? "home" : here.id;
    nav.querySelectorAll("a").forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    if (y < innerHeight * .7) up.classList.remove("show"); else if (!narrow.matches || end || y < was - 4) up.classList.add("show"); else if (y > was + 4) up.classList.remove("show");
    was = y; };
  ["scroll", "resize"].forEach(n => addEventListener(n, () => { tick ||= requestAnimationFrame(place); }, { passive: true })); place();

  /* ---- Portfolio: a card for each type of work. Its page opens in place at #work-<id>, so Back and shared links work ---- */
  const ready = t => C.sampleSpaces || t.courses.length > 0, types = C.types.filter(ready), name = document.title, root = document.body;
  put("grid", C.types.map(t => UI.type(t, ready(t))).join(""));
  let from = null; /* where the visitor was on the home page */
  const jump = y => scrollTo({ top: y, behavior: "instant" });
  const route = first => {
    const t = types.find(t => location.hash === "#work-" + t.id), was = root.classList.contains("on-type");
    if (!t && !was) return;
    const show = () => {
      root.classList.toggle("on-type", !!t); $("type").hidden = !t; document.title = t ? `${t.title} | ${name}` : name;
      if (t) { put("type", UI.typePage(t, types, C.sampleSpaces)); const bar = $("type").querySelector(".tabs"), on = bar.querySelector("[aria-current]"); if (on) bar.scrollLeft = on.offsetLeft - bar.offsetLeft - 60; jump(0); if (first !== true) $("type-title").focus({ preventScroll: true }); }
      else { const part = document.getElementById(location.hash.slice(1)); if (from !== null && (!location.hash || location.hash === "#portfolio")) jump(from); else if (part) part.scrollIntoView({ behavior: "instant" }); else jump(0); from = null; }
      place();
    };
    document.startViewTransition && !calm && first !== true ? document.startViewTransition(show) : show();
  };
  $("grid").addEventListener("click", e => { if (e.target.closest("a")) from = scrollY; });
  addEventListener("hashchange", route); route(true);

  /* ---- Client reviews: the rows drift on their own (CSS). The button stops and starts them ---- */
  $("hush").addEventListener("click", e => { const off = $("reviews").classList.toggle("off"); e.currentTarget.classList.toggle("off", off); e.currentTarget.setAttribute("aria-label", off ? "Move the reviews" : "Pause the moving reviews"); });

  /* ---- Contact ---- */
  const form = $("form"), status = $("status"), talk = $("talk");
  const say = (text, cls) => { const p = Object.assign(document.createElement("p"), { className: cls + " new", textContent: text }); talk.append(p); return p; };
  $("kinds").addEventListener("change", e => {
    talk.querySelectorAll(".new").forEach(p => p.remove());
    say(e.target.value, "out"); const p = say("", "in dots3"); p.innerHTML = '<i></i><i></i><i></i><span class="sr">Typing</span>';
    setTimeout(() => { p.className = "in new"; p.textContent = "Great. Tell me your name, your email, and a little about the project."; }, calm ? 0 : 900);
  });
  /* The window icons: fold the chat, make it larger, close it. Whatever was typed stays. */
  const view = v => {
    form.classList.toggle("fold", v === "fold"); form.classList.toggle("full", v === "full");
    $("chat-sub").textContent = v === "fold" ? "Click to open the chat" : "eLearning Developer";
    $("win-max").setAttribute("aria-label", v === "full" ? "Make chat smaller" : v === "fold" ? "Open chat" : "Make chat larger"); $("win-max").title = v === "full" ? "Restore" : v === "fold" ? "Open" : "Maximise";
  };
  const full = () => form.classList.contains("full"), folded = () => form.classList.contains("fold");
  $("win-min").addEventListener("click", () => view(folded() ? "" : "fold"));
  $("win-max").addEventListener("click", () => view(full() || folded() ? "" : "full"));
  $("win-close").addEventListener("click", () => { view(full() ? "" : "fold"); $("win-max").focus({ preventScroll: true }); });
  form.querySelector("header").addEventListener("click", e => { if (folded() && !e.target.closest("button")) view(""); });
  addEventListener("keydown", e => { if (e.key === "Escape" && full()) view(""); });
  form.elements.message.addEventListener("input", e => { const m = e.target; m.style.height = "auto"; m.style.height = Math.min(m.scrollHeight + 2, 180) + "px"; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fields = [...form.elements], bad = fields.filter(f => f.willValidate && !f.checkValidity());
    fields.forEach(f => f.removeAttribute("aria-invalid"));
    if (bad.length) { bad.forEach(f => f.setAttribute("aria-invalid", "true")); bad[0].focus();
      status.textContent = bad.length === 1 && bad[0].type === "email" && bad[0].value ? "Check the email address. It should look like name@company.com." : "Fill in the highlighted fields, then send again."; return; }
    const d = Object.fromEntries(new FormData(form)), text = `${d.kind ? `I need help with: ${d.kind}\n\n` : ""}${d.message}\n\n${d.name}\n${d.email}`;
    if (C.profile.formEndpoint) {
      status.textContent = "Sending your message.";
      try { const r = await fetch(C.profile.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) }); if (!r.ok) throw 0; form.reset(); status.textContent = "Message sent. I'll reply by email."; return; }
      catch { status.textContent = `The message didn't go through. Send it to ${C.profile.email} instead.`; }
    } else {
      location.href = `mailto:${C.profile.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(text)}`;
      status.textContent = `Your email app should open with the message ready to send. If it doesn't, copy the message and email it to ${C.profile.email}.`;
    }
    const b = Object.assign(document.createElement("button"), { type: "button", className: "btn ghost", textContent: "Copy message" });
    b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Copy blocked. Select your text above."; } });
    status.append(document.createElement("br"), b);
  });
}
