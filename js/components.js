/* Reusable components. Each takes data and returns markup. */
window.UI = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
  const obj = (name, cls = "") => `<img class="obj ${cls}" src="assets/3d/${esc(name)}.webp" alt="" loading="${cls ? "eager" : "lazy"}">`;
  const cover = p => p.scene ? `<span class="cover ${esc(p.tone)}"><img class="scene" src="${esc(p.scene)}" alt="" loading="lazy"></span>` : p.computer ? `<span class="cover duo ${esc(p.tone || "ice")}"><img class="pc" src="${esc(p.computer)}" alt="">${p.phone ? `<img class="ph" src="${esc(p.phone)}" alt="">` : ""}</span>` : p.image ? `<span class="cover"><img class="shot" src="${esc(p.image)}" alt=""></span>` : `<span class="cover ${esc(p.tone || "navy")}">${obj(p.art || "player")}</span>`;
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  return {
    esc, obj,
    strip: items => { const ul = h => `<ul${h}>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`; return ul("") + ul(' aria-hidden="true"').repeat(2); },
    /* A type of work: only the picture and the button open its page */
    type: (t, open) => `<article class="work">${open ? `<a class="open" href="#work-${esc(t.id)}" tabindex="-1" aria-hidden="true">${cover(t)}</a>` : cover(t)}<h3 class="pair"><span>${esc(t.title)}</span>${t.label ? `<i></i> <span>${esc(t.label)}</span>` : ""}</h3><p>${esc(t.about)}</p>${open ? `<a class="see" href="#work-${esc(t.id)}">View Work<span class="sr">: ${esc(t.title)}</span>${arrow}</a>` : ""}</article>`,
    /* The page of one type: tabs, a short introduction, then one section for each course */
    typePage(t, types, spaces) {
      const list = t.courses.slice(0, 4), n = list.length;
      while (spaces && list.length < 3) list.push(null);
      return `<div class="tabs-bar"><a class="btn ghost go-back" href="#portfolio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>All Work</a><div class="tabs" role="navigation" aria-label="Types of work">${(types.length > 1 ? types : []).map(x => `<a href="#work-${esc(x.id)}"${x === t ? ' aria-current="page"' : ""}>${esc(x.title)}</a>`).join("")}</div></div>
        <header class="type-head"><div><h2 id="type-title" tabindex="-1">${esc(t.title)}</h2>${t.label ? `<p class="sub">${esc(t.label)}</p>` : ""}<p class="lead">${esc(t.about)}</p></div>${obj(t.art, "big")}</header>
        ${n < list.length ? `<p class="spaces">Sample page: ${n ? "the empty spaces are" : "these three spaces are"} waiting for your courses.</p>` : ""}
        ${list.map(c => c ? `<article class="course">${cover(c)}<div><h3>${esc(c.title)}</h3><p>${esc(c.about)}</p>${c.link ? `<a class="btn" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.action || t.action)}<span class="sr">: ${esc(c.title)} (opens in a new tab)</span></a>` : c.links ? `<div class="btns">${c.links.map(l => `<a class="btn" href="${esc(l.link)}" target="_blank" rel="noopener">${esc(l.label)}<span class="sr"> live demo (opens in a new tab)</span></a>`).join("")}</div>` : ""}</div></article>`
          : `<article class="course empty">${cover({ art: t.art, tone: "navy" })}<div><h3>Course Title</h3><p>Your short summary goes here: who the course is for, what learners do, and what they can do afterwards.</p><span class="btn ghost">${esc(t.action)}</span></div></article>`).join("")}`;
    },
    role: r => `<li><span>${esc(r.dates)}</span><div><h3>${esc(r.title)}</h3><p class="place">${esc(r.place)}</p><p>${esc(r.about)}</p></div></li>`,
    step: (s, i) => `<li style="--i:${i}"><span class="pin">${obj(s.art)}</span><h3>${i + 1}. ${esc(s.title)}</h3><p>${esc(s.about)}</p></li>`,
    pane: (s, i) => `<article class="pane${i ? "" : " on"}">${obj(s.art)}<h3><button type="button" aria-expanded="${!i}" aria-controls="do-${i}">${esc(s.title)}</button></h3><div class="about-it" id="do-${i}"><p>${esc(s.about)}</p></div></article>`,
    service: s => `<article class="svc">${obj(s.art)}<h3>${esc(s.title)}</h3><div><p>${esc(s.about)}</p></div></article>`,
    track: g => `<div class="track"><h3>${esc(g.title)}</h3><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`,
    kind: (k, i) => `<input class="sr" type="radio" name="kind" id="k-${i}" value="${esc(k)}"><label for="k-${i}">${esc(k)}</label>`,
    find: (name, url, path) => `<a href="${esc(url)}" aria-label="${esc(name)}" title="${esc(name)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></a>`,
    way: (label, text, url) => `<a href="${esc(url)}" rel="noopener"><span><b>${esc(label)}</b>${esc(text)}</span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></i></a>`,
    review: (q, bit) => `<figure class="review${bit ? " bit" : ""}"><div class="rate">${q.stars ? `<span role="img" aria-label="${+q.stars} out of 5 stars">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.900 5.900 6.500.9-4.700 4.600 1.100 6.500-5.800-3.100-5.800 3.100 1.100-6.500L2.600 9.600l6.500-.9z"/></svg>'.repeat(Math.round(q.stars))}</span>` : '<svg class="mark" viewBox="0 0 32 24" aria-hidden="true"><path d="M0 24V13.500C0 5.500 4.500 1 12.500 0v5C8.700 5.900 6.800 8 6.700 11H13v13zM19 24V13.500C19 5.500 23.500 1 31.500 0v5c-3.800.9-5.700 3-5.800 6H32v13z"/></svg>'}</div>${bit ? "" : `<h3>${esc(q.title)}</h3>`}<blockquote>${esc(bit ? q.highlight : q.quote)}</blockquote><figcaption>${q.photo ? `<img src="${esc(q.photo)}" alt="">` : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9.200" r="4.300"/><circle cx="12" cy="25" r="9.700"/></svg>'}<span><b>${esc(q.name)}</b>${esc(q.role)}</span></figcaption></figure>`,
    /* One or two reviews stand still, three make one moving row, four or more make two. From six, each row has its own reviews */
    wall(list, still) {
      const n = list.length, half = Math.ceil(n / 2), bits = n < 6 && list.every(q => q.highlight), sets = n < 4 ? [list] : n < 6 ? [list, [...list.slice(half), ...list.slice(0, half)]] : [list.slice(0, half), list.slice(half)];
      const set = (s, hide, bit) => `<div class="set"${hide ? ' aria-hidden="true"' : ""}>${s.map(q => this.review(q, bit)).join("")}</div>`;
      if (still || n < 3) return `<div class="line still">${set(list)}</div>`;
      return sets.map((s, r) => { const copies = Math.ceil(3000 / (s.length * 450)) + 1; return `<div class="line" style="--t:${s.length * 13}s">${Array.from({ length: copies }, (_, c) => set(s, c > 0 || (r > 0 && n < 6), r > 0 && bits)).join("")}</div>`; }).join("");
    }
  };
})();
