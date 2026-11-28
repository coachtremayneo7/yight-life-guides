{
  const SITE = window.YIGHT_SITE || { stores: {} };
  const P = window.YIGHT_PRODUCTS || [];
  const STORE_NAMES = { payhip: "Payhip", gumroad: "Gumroad", whop: "Whop", kofi: "Ko-fi", amazon: "Amazon" };
  const STORE_NOTES = { payhip: "Recommended · instant download", gumroad: "Digital download", whop: "Digital download", kofi: "Digital download", amazon: "Paperback" };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const okUrl = u => /^https:\/\//i.test(u || "");
  const money = n => "$" + Number(n).toFixed(2);

  const cover = p => {
    const ph = `<div class="ph"><span class="b">YIGHT</span><span class="s">LIFE GUIDES</span><span class="t">${esc(p.title)}</span>${p.subtitle ? `<span class="u">${esc(p.subtitle)}</span>` : ""}<span class="f">DIGITAL DOWNLOAD</span></div>`;
    if (!p.cover) return ph;
    return `<img src="${esc(p.cover)}" alt="${esc(p.title)} cover" loading="lazy" onerror="this.outerHTML=this.nextElementSibling.innerHTML"><template>${ph}</template>`;
  };

  const buy = (p, cls) => {
    const L = p.links || {};
    const main = okUrl(L.payhip) ? ["payhip", L.payhip] : Object.entries(L).find(([, u]) => okUrl(u));
    const btn = main
      ? `<a class="btn ${cls}" href="${esc(main[1])}" target="_blank" rel="noopener">Buy${main[0] === "amazon" ? " on Amazon" : " now"}</a>`
      : `<span class="btn" aria-disabled="true">Coming soon</span>`;
    const others = Object.entries(L).filter(([k, u]) => okUrl(u) && (!main || k !== main[0]));
    const also = others.length
      ? `<div class="also">Also on: ${others.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${STORE_NAMES[k] || esc(k)}${k === "amazon" ? " (paperback)" : ""}</a>`).join("")}</div>`
      : "";
    return { btn, also };
  };

  const ticks = b => b && b.length ? `<ul class="ticks">${b.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";

  // Featured bundle
  const f = P.find(p => p.featured);
  if (f) {
    const b = buy(f, "btn-teal");
    const save = f.compareAt ? f.compareAt - f.price : 0;
    document.getElementById("featured").innerHTML = `
      <div class="feat">
        <div class="cv">${cover(f)}</div>
        <div>
          <span class="pill">Best value</span>
          <h2>${esc(f.title)}</h2>
          <p>${esc(f.description)}</p>
          ${ticks(f.bullets)}
          <div class="price">${money(f.price)}${f.compareAt ? `<s>${money(f.compareAt)}</s>` : ""}</div>
          ${save > 0 ? `<div class="save">Save ${money(save)} vs. buying all five separately</div>` : ""}
          <div style="margin-top:18px">${b.btn}</div>${b.also}
        </div>
      </div>`;
  }

  // Product grid
  document.getElementById("grid").innerHTML = P.filter(p => !p.featured).map(p => {
    const b = buy(p, "btn-dark");
    return `<article class="card" id="${esc(p.id)}">
      <div class="cvbox"><div class="cv">${cover(p)}</div></div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        ${p.subtitle ? `<div class="sub">${esc(p.subtitle)}</div>` : ""}
        <p>${esc(p.description)}</p>
        ${ticks(p.bullets)}
        <div class="foot"><span class="price">${money(p.price)}</span>${b.btn}</div>${b.also}
      </div>
    </article>`;
  }).join("");

  // Hero cover fan
  const fanSet = [P[1], P[2], f, P[4], P[5]].filter(Boolean);
  const mid = (fanSet.length - 1) / 2;
  document.getElementById("fan").innerHTML = fanSet.map((p, i) => {
    const o = i - mid;
    return `<div class="cv" style="transform:translate(calc(-50% + ${o * 34}%), calc(-50% + ${Math.abs(o) * 6}%)) rotate(${o * 7}deg);z-index:${10 - Math.abs(Math.round(o))}">${cover(p)}</div>`;
  }).join("");

  // Store directory: only verified (filled-in) store links are shown
  const order = ["payhip", "gumroad", "kofi", "whop", "amazon"];
  const live = order.filter(k => okUrl(SITE.stores[k]));
  // A store with no main page but verified product links gets a tile listing those products
  const productTile = k => {
    const items = P.filter(p => okUrl((p.links || {})[k]));
    if (!items.length) return "";
    return `<details class="store"><summary><span class="st"><b>${STORE_NAMES[k]}</b><span>${STORE_NOTES[k]} · ${items.length} products</span></span></summary>${items.map(p => `<a href="${esc(p.links[k])}" target="_blank" rel="noopener">${esc(p.title)}</a>`).join("")}</details>`;
  };
  const tiles = order.map(k => okUrl(SITE.stores[k])
    ? `<a class="store${k === "payhip" ? " primary" : ""}" href="${esc(SITE.stores[k])}" target="_blank" rel="noopener"><b>${STORE_NAMES[k]}</b><span>${STORE_NOTES[k]}</span></a>`
    : productTile(k)).join("");
  document.getElementById("slist").innerHTML = tiles ||
    `<div class="store"><b>Stores opening soon</b><span>Our guides are launching on Payhip and other stores shortly.</span></div>`;

  // Logo, contact, year
  if (SITE.logo) document.querySelectorAll(".brand").forEach(a => { a.innerHTML = `<img src="${esc(SITE.logo)}" alt="YIGHT Life Guides">`; });
  if (SITE.contactEmail) document.getElementById("contact").textContent = "Contact: " + SITE.contactEmail;
  document.getElementById("yr").textContent = new Date().getFullYear();
}
