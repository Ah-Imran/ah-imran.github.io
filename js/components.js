/* Reusable components. Each takes data and returns markup. */
window.UI = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
  const obj = (name, cls = "") => `<img class="obj ${cls}" src="assets/3d/${esc(name)}.webp" alt="" loading="${cls ? "eager" : "lazy"}">`;
  const cover = p => p.computer ? `<span class="cover duo ${esc(p.tone || "ice")}"><img class="pc" src="${esc(p.computer)}" alt="">${p.phone ? `<img class="ph" src="${esc(p.phone)}" alt="">` : ""}</span>` : p.image ? `<span class="cover"><img class="shot" src="${esc(p.image)}" alt=""></span>` : `<span class="cover ${esc(p.tone || "navy")}">${obj(p.art || "player")}</span>`;
  return {
    esc, obj,
    strip: items => { const ul = h => `<ul${h}>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`; return ul("") + ul(' aria-hidden="true"').repeat(2); },
    filter: (c, i) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`,
    project: (p, i) => `<button class="work" type="button" data-i="${i}" style="view-transition-name:p${i}">${cover(p)}<strong>${esc(p.title)}</strong><span class="kind">${esc(p.about)}</span><span class="see">View Project<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button>`,
    projectDetail(p) {
      const list = (title, items) => items?.length ? `<h4>${title}</h4><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
      return `${cover(p)}<div class="detail"><h3 id="dlg-title">${esc(p.title)}</h3><p>${esc(p.more || p.about)}</p>${list("What Learners Do", p.points)}${p.screens?.length ? `<div class="screens">${p.screens.map(s => `<figure><img src="${esc(s.src)}" alt="" loading="lazy"><span>${esc(s.text)}</span></figure>`).join("")}</div>` : ""}${p.facts?.length ? `<h4>What’s Included</h4><p>${esc(p.facts.join(", "))}</p>` : ""}${p.tools?.length ? `<h4>Tools Used</h4><p>${esc(p.tools.join(", "))}</p>` : ""}${p.link ? `<a class="btn" href="${esc(p.link)}">Open preview</a>` : ""}</div>`;
    },
    category: c => `<article class="work">${cover(c)}<h3>${esc(c.title)}</h3><p>${esc(c.about)}</p></article>`,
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
