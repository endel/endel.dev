// Renders work.js and sponsors.json into the page. Content lives in those files.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function external(a) {
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

/** Sets a link's address; only one that leaves the site opens a new tab. */
function link(a, url) {
  a.href = url;
  return /^https?:/.test(url) ? external(a) : a;
}

function media(item) {
  const box = el("div", "card-media");
  const img = el("img");
  img.alt = "";
  img.loading = "lazy";
  if (item.image) {
    img.src = item.image;
  } else {
    img.src = item.logo;
    box.classList.add("card-media-logo");
    if (item.tile) box.style.setProperty("--tile", item.tile);
  }
  box.append(img);
  return box;
}

function card(item, lead) {
  // links can't nest, so a card with extra links is a div whose title link covers it
  const multi = item.url && item.links?.length;
  const node = item.url && !multi ? link(el("a", "card"), item.url) : el("div", "card");
  if (multi) node.classList.add("card-multi");
  if (lead) node.classList.add("card-lead");
  if (!item.image && !item.logo) console.warn(`work.js: "${item.title}" has no image or logo`);
  node.append(media(item));

  const body = el("div", "card-body");
  const head = el("div", "card-head");
  const title = el("h4", "card-title", multi ? null : item.title);
  if (multi) {
    title.append(link(el("a", "card-main", item.title), item.url));
  }
  head.append(title);
  if (item.status) head.append(el("span", "chip chip-status", item.status));
  body.append(head);
  if (item.desc) body.append(el("p", "card-desc", item.desc));
  if (multi) {
    const links = el("p", "card-links");
    for (const extra of item.links) links.append(link(el("a", null, extra.label), extra.url));
    body.append(links);
  }
  if (item.tags?.length) {
    const tags = el("div", "tags");
    for (const tag of item.tags) tags.append(el("span", "chip", tag));
    body.append(tags);
  }
  node.append(body);
  return node;
}

function row(item) {
  const li = el("li", "row");
  if (item.year) li.append(el("span", "row-year", item.year));
  const a = external(el("a", null, item.title));
  a.href = item.url;
  li.append(a);
  if (item.desc) li.append(el("span", "row-desc", item.desc));
  return li;
}

/** Prev/next buttons for a horizontally scrolling row; hidden while everything fits. */
function scrollNav(list, label) {
  const nav = el("div", "scroll-nav");
  const prev = el("button", null, "←");
  const next = el("button", null, "→");
  prev.type = next.type = "button";
  prev.setAttribute("aria-label", `Scroll ${label} back`);
  next.setAttribute("aria-label", `Scroll ${label} forward`);
  nav.append(prev, next);

  const page = (direction) => list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  prev.addEventListener("click", () => page(-1));
  next.addEventListener("click", () => page(1));

  const update = () => {
    const max = list.scrollWidth - list.clientWidth;
    nav.hidden = max <= 1;
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft >= max - 1;
  };
  list.addEventListener("scroll", update, { passive: true });
  // card width follows a container query, so watch the list and its content
  const observer = new ResizeObserver(update);
  observer.observe(list);
  queueMicrotask(() => list.firstElementChild && observer.observe(list.firstElementChild));
  return nav;
}

function renderBand(band) {
  const target = document.querySelector(`[data-band="${band}"]`);
  if (!target) return;
  const items = WORK.filter((item) => item.band === band);

  for (const group of GROUPS) {
    const members = items.filter((item) => item.group === group.id);
    if (!members.length) continue;

    const section = el("section", "group");
    const header = el("header", "group-head");
    if (group.title) {
      const title = el("h3", "group-title");
      if (group.url) title.append(link(el("a", null, group.title), group.url));
      else title.textContent = group.title;
      header.append(title);
      if (group.note) header.append(el("p", "group-note", group.note));
      section.append(header);
    }

    if (group.flat) {
      const list = el("div", "pair");
      for (const item of members) list.append(card(item));
      section.append(list);
    } else if (band === "past") {
      const list = el("ul", "rows");
      for (const item of members) list.append(row(item));
      section.append(list);
    } else {
      // first entry opens the group as a big card; the rest scroll sideways
      const [lead, ...rest] = members;
      section.append(card(lead, true));
      if (rest.length) {
        const list = el("div", "grid");
        for (const item of rest) list.append(card(item));
        header.append(scrollNav(list, group.title));
        section.append(list);
      }
    }
    target.append(section);
  }
}

// GitHub serves avatars at 460px unless asked.
function avatarUrl(url, px) {
  if (!url.includes("avatars.githubusercontent.com")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}s=${px * 2}`;
}

const SPONSOR_TIERS = [
  { tier: "sponsor", label: "Sponsors", px: 72, rel: "sponsored noopener", named: true },
  { tier: "backer", label: "Backers", px: 40, rel: "sponsored noopener", named: false },
  { tier: "past", label: "Past sponsors", px: 28, rel: "nofollow noopener", named: false },
];

async function renderSponsors() {
  const target = document.querySelector("[data-sponsors]");
  if (!target) return;

  let sponsors;
  try {
    const response = await fetch("sponsors.json");
    if (!response.ok) throw new Error(response.status);
    sponsors = await response.json();
  } catch {
    return; // the static "become a sponsor" link stays as the fallback
  }

  for (const { tier, label, px, rel, named } of SPONSOR_TIERS) {
    const members = sponsors.filter((s) => s.tier === tier);
    if (!members.length) continue;

    const block = el("div", `sponsor-tier sponsor-tier-${tier}`);
    block.append(el("h3", "sponsor-label", label));
    const list = el("div", "sponsor-list");
    for (const s of members) {
      const a = el("a", "sponsor");
      a.href = s.url;
      a.target = "_blank";
      a.rel = rel;
      a.title = s.name;
      const img = el("img");
      img.src = avatarUrl(s.avatar, px);
      img.alt = named ? "" : s.name;
      img.width = img.height = px;
      img.loading = "lazy";
      a.append(img);
      if (named) a.append(el("span", "sponsor-name", s.name));
      list.append(a);
    }
    block.append(list);
    target.append(block);
  }
}

for (const band of ["shipped", "experiments", "past"]) renderBand(band);
renderSponsors();
