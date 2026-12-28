"use strict";
/* aboutme.js — the whole website's JavaScript in one file. */

/* ======================================================================
   PART 1: YOUR INFORMATION. Edit this part: your details, links, TikTok videos, editing examples, ideas.
   ====================================================================== */

/* ---------- About you ---------- */
/* YOUR MAIN SETTINGS. Edit this part first.
   Pictures: save your files in assets/images/... using the names below (or change the names here).
   Until a file exists, a coloured box shows where it should go. */
const PERSONAL = {
  nickname: "Ryometo",
  realName: "Sokleang",
  age: 19,
  education: "Computer Science Student",
  year: "Year 2",
  slogan: "Creating Ideas. Sharing Creativity. Inspiring Others.",
  roles: [
    "Video Editor",
    "Computer Science Student",
    "Idea Explorer",
    "Content Creator",
  ],
  profile: "image/ichigoo.jpg",
  whoPhoto: "image/nh too.jpg",
  banner: "assets/images/banner/banner.jpg",
  email: "sokleangkun400@gmail.com", // used by the contact form (same address as your portfolio site)
  interests: [
    "Video Editing",
    "Technology",
    "Creativity",
    "Web Development",
    "Learning New Things",
  ],
  intro:
    "My name is Sokleang, but most people know me as Ryometo. I’m a Computer Science student who loves creativity, technology, video editing, and discovering new ideas. I enjoy creating things, learning new skills, and sharing what I discover with my followers.",
  who: "My name is Sokleang, and Ryometo is the nickname I use on TikTok and social media. I’m currently a second-year Computer Science student. I enjoy learning about technology, creating videos, editing content, and exploring new ideas. I like trying new things and sharing what I learn with others.",
  personality: [
    { icon: "fa-lightbulb", t: "Creative Thinker" },
    { icon: "fa-magnifying-glass", t: "Curious Learner" },
    { icon: "fa-microchip", t: "Technology Lover" },
    { icon: "fa-clapperboard", t: "Video Editing Enthusiast" },
    { icon: "fa-compass", t: "Idea Explorer" },
    { icon: "fa-video", t: "Content Creator" },
  ],
  interestCards: [
    { icon: "fa-film", t: "Video Editing" },
    { icon: "fa-laptop-code", t: "Computer Science" },
    { icon: "fa-code", t: "Website Development" },
    { icon: "fa-wand-magic-sparkles", t: "Creative Ideas" },
    { icon: "fa-photo-film", t: "Digital Content" },
    { icon: "fa-graduation-cap", t: "Learning New Technologies" },
  ],
  enjoy: [
    {
      img: "assets/images/ideas/enjoy-learning.jpg",
      t: "Learning New Things",
      d: "Every new skill opens another door, and I like sharing what I learn.",
    },
    {
      img: "image/photo_2026-11-26_22-56-45.jpg",
      t: "Exploring Technology",
      d: "I like finding out how apps, tools and websites work.",
    },
    {
      img: "image/IMG_20261127_005054.jpg",
      t: "Creating Videos",
      d: "Turning clips, music and ideas into something people enjoy watching.",
    },
    {
      img: "image/IMG_20261127_004018.jpg",
      t: "Listening to Music",
      d: "Music sets the mood for my edits and my day.",
    },
    {
      img: "assets/images/ideas/enjoy-ideas.jpg",
      t: "Discovering New Ideas",
      d: "Inspiration can come from anywhere, so I keep exploring.",
    },
    {
      img: "assets/images/ideas/enjoy-projects.jpg",
      t: "Creative Projects",
      d: "Spending time on projects that let me try something new.",
    },
    {
      img: "image/IMG_20261021_200655.jpg",
      t: "Playing Gameee",
      d: "Spending time on a game just for relex and enjoying for the free times.",
    },
  ],
  // Add new milestones at the end. when = optional date or label.
  journey: [
    {
      when: "",
      t: "My interest in technology",
      d: "It started with curiosity about how apps, websites and devices work.",
    },
    {
      when: "",
      t: "Becoming a Computer Science student",
      d: "Now in my second year, I’m learning how to build things with code.",
    },
    {
      when: "",
      t: "Exploring video editing",
      d: "I discovered CapCut and started experimenting with effects, transitions and colour.",
    },
    {
      when: "",
      t: "Creating websites",
      d: "I began building websites to practise my skills and share my ideas.",
    },
    {
      when: "",
      t: "Sharing on TikTok",
      d: "I started posting my edits and ideas under the name Ryometo.",
    },
    {
      when: "",
      t: "My goal",
      d: "To keep learning and to share useful information with people who enjoy my content.",
    },
  ],
};

/* ---------- Social media accounts ---------- */
/* your social media accounts.
   Leave url empty ('') for an account you don't use yet: its button shows "link not added yet".
   In the Social section, extra platforms only appear when you give them a url.
   In the Contact section every platform is listed; one without a url shows "Link not added yet".
   Delete a platform you will never use (and its name in the Contact list below). */
const SOCIAL = {
  tiktok: {
    name: "TikTok",
    handle: "@___anime.sl.edit",
    url: "https://tiktok.com/@___anime.sl.edit",
    icon: "fa-brands fa-tiktok",
    img: "image/ichigoo.jpg",
    cta: "Follow Me on TikTok",
    desc: "My videos, edits and creative ideas.",
  },
  telegram: {
    name: "Telegram Channel",
    handle: "Ryometo",
    url: "https://t.me/ryometo",
    icon: "fa-brands fa-telegram",
    img: "image/ichigoo.jpg",
    banner: "image/bannerichigo.jpeg",
    cta: "Join My Telegram Channel",
    desc: "Join my Telegram channel to discover new information, creative ideas, editing techniques, useful resources, and updates whenever I share something new.",
  },
  facebook: {
    name: "Facebook Page",
    handle: "",
    url: "https://www.facebook.com/share/1E8m2dAgbn/",
    icon: "fa-brands fa-facebook",
    img: "image/ichigoo.jpg",
    cta: "Visit My Facebook Page",
    desc: "Follow my page for creative ideas, updates and things I want to share.",
  },
};

/* ---------- TikTok videos ---------- */
/* the videos in the TikTok carousel on the home page.
   video = your own video file (its first frame is used as the card cover).
   thumb = optional fallback picture when there is no video.   url = link to the video on TikTok.
   Optional: id = the number at the end of the video link (shows TikTok's official player in the popup),
             video = your own video file (for example assets/videos/clip-1.mp4).
   The website cannot fetch your latest videos by itself, so add each video here. */
const TIKTOK = [
  {
    title: "Sample video 1",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-1.jpg",
    url: "https://vt.tiktok.com/ZSsMsWnns/",
    id: "",
    video: "video/aizen2.mp4",
  },
  {
    title: "Sample video 2",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-2.jpg",
    url: "https://vt.tiktok.com/ZSsMsqwrq/",
    id: "",
    video: "video/Toshiro.mp4",
  },
  {
    title: "Sample video 3",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-3.jpg",
    url: "https://vt.tiktok.com/ZSsMsVnTr/",
    id: "",
    video: "video/Senjumaru.mp4",
  },
  {
    title: "Sample video 4",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-4.jpg",
    url: "https://vt.tiktok.com/ZSsMsvGGN/",
    id: "",
    video: "video/Unohana.mp4",
  },
  {
    title: "Sample video 5",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-5.jpg",
    url: "https://vt.tiktok.com/ZSsMsH2Eo/",
    id: "",
    video: "video/megumi.mp4",
  },
  {
    title: "Sample video 6",
    caption: "Replace this with your own caption.",
    thumb: "assets/images/tiktok/video-6.jpg",
    url: "https://vt.tiktok.com/ZSsMsvnve/",
    id: "",
    video: "video/rukia.mp4",
  },
];

/* ---------- Editing examples ---------- */
// TURNED OFF FOR NOW. Editing data. To use it again: select these lines and press Ctrl+/ (Cmd+/ on Mac) in your editor to remove the // marks.

// /* your CapCut editing examples.
//    For each technique add: before / after pictures (assets/images/editing/<id>-before.jpg and -after.jpg),
//    an optional video file, the real CapCut effect name, and your own steps.
//    Nothing here is real CapCut advice yet: replace the sample text with what you actually do. */
// const SAMPLE_STEPS = ['Replace this with your first editing step.', 'Replace this with your second step.', 'Add as many steps as you need.'];
// const edit = (id, title, desc, icon) => ({id, title, desc, icon, steps: SAMPLE_STEPS, effect: '', video: '',
//   before: `assets/images/editing/${id}-before.jpg`, after: `assets/images/editing/${id}-after.jpg`});
// const EDITING = [
//   edit('smooth-transitions', 'Smooth Transitions', 'How clips flow from one to the next.', 'fa-shuffle'),
//   edit('motion-effects', 'Motion Effects', 'Movement that gives a video energy.', 'fa-gauge-high'),
//   edit('text-animation', 'Text Animation', 'Titles and captions that move with the video.', 'fa-font'),
//   edit('color-adjustments', 'Color Adjustments', 'Changing colour and light to set the mood.', 'fa-palette'),
//   edit('slow-motion', 'Slow Motion', 'Stretching a moment to make it stand out.', 'fa-hourglass-half'),
//   edit('beat-sync', 'Beat Sync', 'Cutting the video to match the music.', 'fa-music'),
//   edit('cinematic-effects', 'Cinematic Effects', 'A film-like look for ordinary clips.', 'fa-clapperboard'),
//   edit('creative-ideas', 'Creative Video Ideas', 'Fresh ideas for what to make next.', 'fa-lightbulb')
// ];

/* ---------- Ideas and updates ---------- */
// TURNED OFF FOR NOW. Ideas data. To use it again: select these lines and press Ctrl+/ (Cmd+/ on Mac) in your editor to remove the // marks.

// /* the cards on the My Ideas page. Add a new line to IDEAS or UPDATES to publish something new.
//    mkItem(id, category, title, short description, date YYYY-MM-DD). The picture is assets/images/ideas/<id>.jpg.
//    body = the paragraphs shown in the "Read More" popup. */
// const mkItem = (id, cat, title, desc, date, body) => ({id, cat, title, desc, date, img: `assets/images/ideas/${id}.jpg`,
//   body: body || [`Sample article. Replace this text with your own words about “${title}”.`, 'Each line in this list becomes one paragraph.']});
// const IDEAS = [
//   mkItem('idea-1', 'Creative Ideas', 'Sample: a creative editing idea', 'Replace this with an idea about editing, content or technology.', '2026-11-01'),
//   mkItem('idea-2', 'Useful Information', 'Sample: something useful to know', 'Share information that could help your followers learn something new.', '2026-10-28'),
//   mkItem('idea-3', 'Things I Discover', 'Sample: a tool I discovered', 'An app, website or technique you found and want to share.', '2026-10-20'),
//   mkItem('idea-4', 'My Thoughts', 'Sample: a personal thought', 'A short thought, experience or piece of inspiration.', '2026-10-12'),
//   mkItem('idea-5', 'Learning Something New', 'Sample: something I learned', 'Something from your Computer Science studies: coding, websites or technology.', '2026-10-05')
// ];
// const UPDATES = [
//   mkItem('upd-1', 'New Tutorial', 'Sample: a new editing tutorial', 'Tell your followers about a new tutorial.', '2026-11-02'),
//   mkItem('upd-2', 'New TikTok Video', 'Sample: a new TikTok video', 'Announce a new video and where to watch it.', '2026-10-30'),
//   mkItem('upd-3', 'Technology Info', 'Sample: interesting technology news', 'Share a technology fact or a useful website or app.', '2026-10-22'),
//   mkItem('upd-4', 'Personal Update', 'Sample: a personal update', 'A short update about what you are working on.', '2026-10-15')
// ];

/* ======================================================================
   PART 2: THE CODE. You do not need to change anything below.
   ====================================================================== */

/* ---------- Shared tools (theme, popup, favourites, copy, share) ---------- */
/* helpers and features shared by every page: theme, progress bar, scroll reveal, popups, favourites, copy, share. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
const pic = (src, alt = "") =>
  `<div class="pic"><span>Add image:<br>${esc(src)}</span><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()"></div>`;
const btn = (url, label, cls = "") =>
  url
    ? `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
    : `<span class="btn off ${cls}" aria-disabled="true">${label} (link not added yet)</span>`;
const fmtDate = (d) =>
  new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
const store = {
  get(k, f) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? f;
    } catch (e) {
      return f;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};

/* toast, copy, share */
function toast(m) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.setAttribute("role", "status");
    document.body.append(t);
  }
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(t.h);
  t.h = setTimeout(() => t.classList.remove("show"), 2200);
}
function copy(text, msg) {
  navigator.clipboard.writeText(text).then(
    () => toast(msg || "Copied"),
    () => toast("Could not copy. Please copy it by hand."),
  );
}
function share(title, text) {
  if (navigator.share)
    navigator.share({ title, text, url: location.href }).catch(() => {});
  else copy(location.href, "Page link copied");
}

/* favourites (saved in this visitor's browser only) */
const isFav = (id) => store.get("ryo-favs", []).includes(id);
function toggleFav(id, el) {
  let f = store.get("ryo-favs", []);
  f = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
  store.set("ryo-favs", f);
  el.classList.toggle("on", f.includes(id));
  el.setAttribute("aria-pressed", f.includes(id));
}
const favBtn = (id) =>
  `<button class="icon fav${isFav(id) ? " on" : ""}" data-fav="${id}" aria-label="Favourite" aria-pressed="${isFav(id)}"><i class="fa-solid fa-heart"></i></button>`;

/* popup */
function modal(html) {
  let v = $(".veil");
  if (!v) {
    v = document.createElement("div");
    v.className = "veil";
    v.innerHTML = '<div class="box" role="dialog" aria-modal="true"></div>';
    document.body.append(v);
    v.addEventListener("click", (e) => {
      if (e.target === v || e.target.closest("[data-x]")) shut();
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") shut();
    });
  }
  const b = $(".box", v);
  b.innerHTML = html;
  b.scrollTop = 0;
  v.classList.add("open");
  document.body.style.overflow = "hidden";
  const f = $("button,a,input", b);
  if (f) f.focus();
  return b;
}
function shut() {
  const v = $(".veil");
  if (v) {
    v.classList.remove("open");
    $$("video,iframe", v).forEach((x) => x.remove());
  }
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-fav]");
  if (f) {
    toggleFav(f.dataset.fav, f);
    return;
  }
  const s = e.target.closest("[data-share]");
  if (s) {
    share(s.dataset.share, s.dataset.text || "");
    return;
  }
  const c = e.target.closest("[data-copy]");
  if (c) {
    copy(c.dataset.copy, c.dataset.msg);
    return;
  }
  const l = e.target.closest("[data-lightbox]");
  if (l)
    modal(
      `<div class="mh"><h3>${esc(l.dataset.lightbox)}</h3><button class="btn ghost sm" data-x>Close</button></div><div class="lbx">${$(".pic", l).outerHTML}</div>`,
    );
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-lightbox]"))
    e.target.click();
});

/* theme (dark / light, remembered) */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("ryo-theme", t);
  } catch (e) {}
  const i = $("#theme i");
  if (i) i.className = t === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

/* typing animation */
function typer(el, R) {
  if (reduced) {
    el.textContent = R[0];
    return;
  }
  let i = 0,
    j = 0,
    del = false;
  (function t() {
    const w = R[i];
    j += del ? -1 : 1;
    el.textContent = w.slice(0, j);
    let ms = del ? 40 : 90;
    if (!del && j === w.length) {
      del = true;
      ms = 1500;
    } else if (del && j === 0) {
      del = false;
      i = (i + 1) % R.length;
      ms = 300;
    }
    setTimeout(t, ms);
  })();
}

/* fill the personal blocks from personalInfo.js */
function fillPersonal() {
  $$("[data-p]").forEach((e) => (e.textContent = PERSONAL[e.dataset.p]));
  const set = (id, html) => {
    const b = $(id);
    if (b) b.innerHTML = html;
  };
  const bi = $(".bimg");
  if (bi) bi.src = PERSONAL.banner;
  set("#me", pic(PERSONAL.profile, PERSONAL.nickname));
  set("#photo", pic(PERSONAL.whoPhoto, "Sokleang"));
  set(
    "#info",
    [
      ["Nickname", PERSONAL.nickname],
      ["Real name", PERSONAL.realName],
      ["Age", PERSONAL.age],
      ["Education", PERSONAL.education],
      ["Year", PERSONAL.year],
      ["Interests", PERSONAL.interests.join(", ")],
    ]
      .map(
        ([k, v]) =>
          `<div><span class="mut sm">${k}</span><b>${esc(v)}</b></div>`,
      )
      .join(""),
  );
  const iconCard = (x) =>
    `<div class="card rv"><i class="fa-solid ${x.icon} ic"></i><h3>${esc(x.t)}</h3></div>`;
  set("#pers", PERSONAL.personality.map(iconCard).join(""));
  set("#ints", PERSONAL.interestCards.map(iconCard).join(""));
  set(
    "#enjoy",
    PERSONAL.enjoy
      .map(
        (x) =>
          `<figure class="enjoy rv" data-lightbox="${esc(x.t)}" tabindex="0">${pic(x.img, x.t)}<figcaption><b>${esc(x.t)}</b><span>${esc(x.d)}</span></figcaption></figure>`,
      )
      .join(""),
  );
  set(
    "#journey",
    PERSONAL.journey
      .map(
        (x) =>
          `<div class="tl-item rv">${x.when ? `<span class="mut sm">${esc(x.when)}</span>` : ""}<h3>${esc(x.t)}</h3><p class="mut">${esc(x.d)}</p></div>`,
      )
      .join(""),
  );
  const fi = $(".float-icons");
  if (fi) {
    const pos = [
      ["47%", "16%"],
      ["94%", "12%"],
      ["94%", "82%"],
      ["4%", "86%"],
      ["50%", "90%"],
    ];
    fi.innerHTML = Object.values(SOCIAL)
      .filter((s) => s.url)
      .slice(0, 5)
      .map(
        (s, i) =>
          `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)}" style="left:${pos[i][0]};top:${pos[i][1]};animation-delay:${-i * 1.1}s"><i class="${s.icon}"></i></a>`,
      )
      .join("");
  }
  const p = $(".ptcs");
  if (p && !reduced)
    for (let i = 0; i < 26; i++) {
      const d = document.createElement("i");
      d.className = "pt";
      d.style.cssText = `left:${Math.random() * 100}%;animation-delay:${-Math.random() * 9}s;animation-duration:${7 + Math.random() * 7}s`;
      p.append(d);
    }
  const ty = $("#type");
  if (ty) typer(ty, PERSONAL.roles);
}

function boot() {
  fillPersonal();
  const th = $("#theme");
  if (th)
    th.onclick = () =>
      setTheme(
        document.documentElement.dataset.theme === "dark" ? "light" : "dark",
      );
  const prog = $("#prog"),
    top = document.createElement("button");
  top.id = "to-top";
  top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
  document.body.append(top);
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
      top.classList.toggle("show", scrollY > 500);
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () =>
    document.body.classList.toggle("paused", document.hidden),
  ); // pause animations when the tab is hidden
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  $$(".rv").forEach((e, i) => {
    e.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(e);
  });
}
addEventListener("DOMContentLoaded", boot);

/* ---------- Menu and footer ---------- */
/* builds the header (menu, theme button) and the footer on every page from your data files. */
(function () {
  // 'My Ideas' and 'Editing' are turned off for now. To use them again, add ['#ideas', 'My Ideas'], ['#editing', 'Editing'] back here (after 'About Me').
  const L = [
    ["#home", "Home"],
    ["#about", "About Me"],
    ["#tiktok", "My TikTok"],
    ["#social", "Social Media"],
    ["index.html", "My Link"],
  ];
  const brand = `<a class="brand" href="#home"><span class="av">${pic(PERSONAL.profile, PERSONAL.nickname)}</span><b>${esc(PERSONAL.nickname)}</b></a>`;
  $("#nav").outerHTML = `<div id="prog"></div><header class="nav">${brand}
    <nav class="links" id="links">${L.map(([h, t]) => `<a${t === "My Link" ? ' class="x"' : ""} href="${h}">${t}</a>`).join("")}<a class="x" href="portfolio.html">Portfolio site</a></nav>
    <div class="tools"><button id="theme" class="icon" aria-label="Switch between dark and light mode"><i class="fa-solid fa-sun"></i></button>
    <button id="burger" class="icon" aria-label="Open menu" aria-controls="links" aria-expanded="false"><i class="fa-solid fa-bars"></i></button></div></header>`;
  setTheme(document.documentElement.dataset.theme || "dark");
  const links = $("#links"),
    burger = $("#burger");
  burger.onclick = () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  links.onclick = (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
    }
  };
  const soc = Object.values(SOCIAL).filter((s) => s.url);
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="foot"><div class="wrap fgrid">
    <div>${brand}<p class="mut" style="margin:.8rem 0">A little corner of the internet for ideas, editing and creativity.</p>
      <div class="row">${soc.map((s) => `<a class="icon" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)}"><i class="${s.icon}"></i></a>`).join("")}</div></div>
    <div class="fl"><b>Explore</b>${L.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
    <div class="fl"><b>More from ${esc(PERSONAL.nickname)}</b><a href="../portfolio.html">Portfolio and services</a><a href="../hub.html">Anime hub</a><a href="../index.html">My links</a></div>
    <p class="foot-msg">Thanks for visiting my little corner of the internet. Keep learning, keep creating, and keep sharing your ideas.</p>
    <p class="mut sm">© ${new Date().getFullYear()} ${esc(PERSONAL.nickname)}</p></div></footer>`,
  );
  // highlight the menu link of the section you are looking at
  const A = $$('#links a[href^="#"]');
  const spy = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          A.forEach((a) =>
            a.classList.toggle(
              "on",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  ["home", "about", "tiktok", "social"]
    .forEach // add 'ideas', 'editing' back when you turn those sections on
    ((id) => {
      const s = document.getElementById(id);
      if (s) spy.observe(s);
    });
})();

/* ---------- Home: TikTok carousel ---------- */
/* home page TikTok section: profile header and the automatic video carousel. */
(function () {
  const box = $("#tt");
  if (!box) return;
  const T = SOCIAL.tiktok;
  const head = `<div class="tt-head rv"><span class="avatar">${pic(T.img, PERSONAL.nickname)}</span>
    <div><h3>${esc(PERSONAL.nickname)} <span class="mut">${esc(T.handle)}</span></h3><p class="mut">${esc(T.desc)}</p></div>
    <div class="row" style="margin:0">${btn(T.url, "Visit My TikTok")}${btn(T.url, "Follow Me", "ghost")}</div></div>`;
  if (!TIKTOK.length) {
    box.innerHTML =
      head + '<p class="empty">No videos yet. Add them in aboutme.js.</p>';
    return;
  }
  box.innerHTML =
    head +
    `<div class="car" id="car" role="region" aria-roledescription="carousel" aria-label="My TikTok videos">
    <div class="track" tabindex="0">${TIKTOK.map(
      (
        v,
        i,
      ) => `<article class="vc" data-v="${i}"><div class="vt">${v.video ? `<video class="vcover" src="${esc(v.video)}" muted playsinline preload="metadata" aria-label="${esc(v.title)} video cover"></video>` : pic(v.thumb, v.title)}<i class="fa-solid fa-play pl"></i></div>
      <div class="vb"><h4>${esc(v.title)}</h4><p class="mut sm">${esc(v.caption)}</p><div class="row">${favBtn("tt-" + i)}${btn(v.url, "Watch on TikTok", "sm ghost")}</div></div></article>`,
    ).join("")}</div>
    <div class="car-ctl"><button class="icon prev" aria-label="Previous video"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="icon pp" aria-label="Pause automatic sliding"><i class="fa-solid fa-pause"></i></button>
      <button class="icon next" aria-label="Next video"><i class="fa-solid fa-chevron-right"></i></button></div>
    <div class="dots">${TIKTOK.map((_, i) => `<button aria-label="Go to video ${i + 1}"></button>`).join("")}</div></div>`;
  const car = $("#car"),
    tr = $(".track", car),
    cs = $$(".vc", tr),
    dots = $$(".dots button", car),
    pp = $(".pp", car);
  $$(".vcover", car).forEach((v) =>
    v.addEventListener(
      "loadeddata",
      () => {
        v.currentTime = 0;
      },
      { once: true },
    ),
  );
  let i = 0,
    play = !reduced,
    hold = false,
    wait;
  const step = () =>
    cs.length > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : tr.clientWidth;
  const mark = () => dots.forEach((d, j) => d.classList.toggle("on", j === i));
  const go = (k) => {
    i = (k + cs.length) % cs.length;
    tr.scrollTo({ left: i * step(), behavior: "smooth" });
    mark();
  };
  const pause = (ms) => {
    hold = true;
    clearTimeout(wait);
    wait = setTimeout(() => (hold = false), ms);
  }; // pause while the visitor interacts
  tr.addEventListener(
    "scroll",
    () => {
      i = Math.min(cs.length - 1, Math.round(tr.scrollLeft / step()));
      mark();
    },
    { passive: true },
  );
  $(".prev", car).onclick = () => {
    go(i - 1);
    pause(8000);
  };
  $(".next", car).onclick = () => {
    go(i + 1);
    pause(8000);
  };
  dots.forEach(
    (d, j) =>
      (d.onclick = () => {
        go(j);
        pause(8000);
      }),
  );
  const showPP = () => {
    pp.innerHTML = `<i class="fa-solid fa-${play ? "pause" : "play"}"></i>`;
    pp.setAttribute(
      "aria-label",
      play ? "Pause automatic sliding" : "Resume automatic sliding",
    );
  };
  pp.onclick = () => {
    play = !play;
    showPP();
  };
  showPP();
  car.addEventListener("pointerdown", () => pause(8000));
  car.addEventListener("touchstart", () => pause(8000), { passive: true });
  car.onmouseenter = car.onfocusin = () => (hold = true);
  car.onmouseleave = car.onfocusout = () => (hold = false);
  setInterval(() => {
    if (!play || hold || document.hidden) return;
    go(tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4 ? 0 : i + 1);
  }, 3500);
  tr.addEventListener("click", (e) => {
    // open the larger preview
    const c = e.target.closest(".vc");
    if (!c || e.target.closest("button,a")) return;
    const v = TIKTOK[c.dataset.v];
    hold = true;
    modal(`<div class="mh"><h3>${esc(v.title)}</h3><button class="btn ghost sm" data-x>Close</button></div>
      <div class="vm">${
        v.id
          ? `<iframe src="https://www.tiktok.com/embed/v2/${encodeURIComponent(v.id)}" title="${esc(v.title)}" allowfullscreen loading="lazy"></iframe>`
          : v.video
            ? `<video controls src="${esc(v.video)}"></video>`
            : pic(v.thumb, v.title)
      }</div>
      <p class="mut">${esc(v.caption)}</p><div class="row">${btn(v.url, "Watch on TikTok")}</div>`);
  });
  mark();
})();

/* ---------- Editing section ---------- */
// TURNED OFF FOR NOW. Editing and Ideas code. To use it again: select these lines and press Ctrl+/ (Cmd+/ on Mac) in your editor to remove the // marks.

// /* editing page: technique cards, popup with before/after slider and steps, tutorials, copy steps. */
// (function () {
//   const g = $('#edit-grid'); if (!g) return;
//   const stepsText = e => e.title + '\n' + e.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
//   g.innerHTML = EDITING.length ? EDITING.map(e => `<article class="card rv"><div class="thumb">${pic(e.after, e.title)}</div>
//     <h3><i class="fa-solid ${e.icon}"></i> ${esc(e.title)}</h3><p class="mut">${esc(e.desc)}</p>
//     <div class="row"><button class="btn sm" data-ex="${e.id}">Watch Example</button><button class="btn ghost sm" data-learn="${e.id}">Learn This Effect</button></div></article>`).join('')
//     : '<p class="empty">No editing examples yet. Add them in aboutme.js.</p>';
//   $('#tut').innerHTML = EDITING.map(e => `<details class="card"><summary>${esc(e.title)}</summary><ol>${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
//     <button class="btn ghost sm" data-steps="${e.id}">Copy Editing Steps</button></details>`).join('');
//   const layer = (src, cls) => `<div class="im ${cls}"><img src="${esc(src)}" alt="" onerror="const p=this.parentNode;this.remove();p.classList.add('ph')"></div>`;
//   function open(id, learn) {
//     const e = EDITING.find(x => x.id === id);
//     const b = modal(`<div class="mh"><h3>${esc(e.title)}</h3><button class="btn ghost sm" data-x>Close</button></div>
//       ${e.video ? `<video class="vid" controls src="${esc(e.video)}"></video>` : ''}
//       <p class="mut sm">Drag the slider to compare the original with the edited version.</p>
//       <div class="ba">${layer(e.after, 'aft')}${layer(e.before, 'bef')}<span class="lb l">Original</span><span class="lb r">Edited</span><input type="range" min="0" max="100" value="50" aria-label="Before and after slider"></div>
//       <p>${esc(e.desc)}</p><p><b>CapCut effect:</b> ${e.effect ? esc(e.effect) : '<span class="mut">not added yet</span>'}</p>
//       <h4 id="st">Editing steps</h4><ol class="steps-l">${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
//       <div class="row"><button class="btn" data-steps="${e.id}">Copy Editing Steps</button>${e.video ? '' : '<span class="btn off">Full video not added yet</span>'}</div>`);
//     const r = $('input', b), bef = $('.bef', b); r.oninput = () => bef.style.clipPath = `inset(0 ${100 - r.value}% 0 0)`;
//     if (learn) $('#st', b).scrollIntoView({behavior: reduced ? 'auto' : 'smooth'});
//   }
//   document.addEventListener('click', ev => {
//     const x = ev.target.closest('[data-ex],[data-learn],[data-steps]'); if (!x) return;
//     if (x.dataset.steps) copy(stepsText(EDITING.find(e => e.id === x.dataset.steps)), 'Editing steps copied');
//     else open(x.dataset.ex || x.dataset.learn, !!x.dataset.learn);
//   });
// })();

// /* ---------- Ideas section ---------- */
// /* ideas page: search, category filter, "Read More" popup, favourites and share. Used for both lists. */
// (function () {
//   function board(key, items) {
//     const g = $('#g-' + key); if (!g) return;
//     const q = $('#q-' + key), ch = $('#ch-' + key); let cat = 'All';
//     ch.innerHTML = ['All', ...new Set(items.map(i => i.cat))].map((c, i) => `<button class="chip${i ? '' : ' on'}">${esc(c)}</button>`).join('');
//     const paint = () => {
//       const t = q.value.trim().toLowerCase();
//       const r = items.filter(i => (cat === 'All' || i.cat === cat) && (i.title + ' ' + i.desc + ' ' + i.cat).toLowerCase().includes(t));
//       g.innerHTML = r.length ? r.map(i => `<article class="card"><div class="thumb">${pic(i.img, i.title)}</div>
//         <div class="meta"><span class="badge">${esc(i.cat)}</span><span class="mut sm">${fmtDate(i.date)}</span></div><h3>${esc(i.title)}</h3><p class="mut">${esc(i.desc)}</p>
//         <div class="row"><button class="btn sm" data-read="${i.id}">Read More</button>${favBtn(i.id)}
//         <button class="icon" data-share="${esc(i.title)}" data-text="${esc(i.desc)}" aria-label="Share"><i class="fa-solid fa-share-nodes"></i></button></div></article>`).join('')
//         : '<p class="empty">Nothing here yet. Try another word or category.</p>';
//     };
//     ch.onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.textContent; $$('.chip', ch).forEach(x => x.classList.toggle('on', x === b)); paint(); };
//     q.oninput = paint; paint();
//   }
//   board('ideas', IDEAS); board('upd', UPDATES);
//   document.addEventListener('click', e => {
//     const r = e.target.closest('[data-read]'); if (!r) return;
//     const i = [...IDEAS, ...UPDATES].find(x => x.id === r.dataset.read);
//     modal(`<div class="mh"><div><span class="badge">${esc(i.cat)}</span> <span class="mut sm">${fmtDate(i.date)}</span></div><button class="btn ghost sm" data-x>Close</button></div>
//       <h3 class="art-t">${esc(i.title)}</h3><div class="thumb big">${pic(i.img, i.title)}</div>${i.body.map(p => `<p>${esc(p)}</p>`).join('')}
//       <div class="row">${favBtn(i.id)}<button class="btn ghost sm" data-share="${esc(i.title)}" data-text="${esc(i.desc)}"><i class="fa-solid fa-share-nodes"></i> Share</button></div>`);
//   });
// })();

/* ---------- Social section ---------- */
/* social page: Telegram, Facebook and TikTok cards, extra platforms, copy-link buttons. */
(function () {
  const box = $("#soc");
  if (!box) return;
  const S = SOCIAL,
    tg = S.telegram,
    fb = S.facebook,
    tk = S.tiktok;
  const copyBtn = (s) =>
    s.url
      ? `<button class="btn ghost sm" data-copy="${esc(s.url)}" data-msg="${esc(s.name)} link copied"><i class="fa-regular fa-copy"></i> Copy link</button>`
      : "";
  const extra = [];
  box.innerHTML = `
    <article class="card soc rv"><div class="banner-img">${pic(tg.banner, tg.name + " banner")}</div>
      <div class="soc-body"><span class="avatar">${pic(tg.img, tg.name)}</span><div style="flex:1;min-width:240px">
        <h3><i class="${tg.icon}"></i> ${esc(tg.name)}: ${esc(tg.handle)}</h3><p class="mut">${esc(tg.desc)}</p><div class="row">${btn(tg.url, tg.cta)}${copyBtn(tg)}</div></div></div>
      </article>
    <div class="grid2">
      <article class="card soc rv"><span class="avatar">${pic(fb.img, fb.name)}</span><h3 style="margin-top:.8rem"><i class="${fb.icon}"></i> ${esc(fb.name)}${fb.handle ? ": " + esc(fb.handle) : ""}</h3>
        <p class="mut">${esc(fb.desc)}</p><div class="row">${btn(fb.url, fb.cta)}${copyBtn(fb)}</div>
        </article>
      <article class="card soc rv"><span class="avatar">${pic(tk.img, tk.name)}</span><h3 style="margin-top:.8rem"><i class="${tk.icon}"></i> ${esc(PERSONAL.nickname)} on ${esc(tk.name)}</h3>
        <p class="mut">${esc(tk.desc)} ${esc(tk.handle)}</p><div class="row">${btn(tk.url, tk.cta)}${copyBtn(tk)}</div></article></div>
    ${extra.length ? `<h3 class="sub">More places to find me</h3><div class="grid3">${extra.map((s) => `<a class="card ct rv" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><i class="${s.icon}"></i><div><b>${esc(s.name)}</b><br><span class="mut sm">${esc(s.handle)}</span></div></a>`).join("")}</div>` : ""}`;
})();

/* ---------- Contact ---------- */
/* Your email and platforms as cards. A platform without a link shows "Link not added yet".
   Remove a platform you don't use from the list of names below. */
(function () {
  const L = $("#clinks");
  if (!L) return;
  const card = (s) =>
    s.url
      ? `<a class="card ct rv" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><i class="${s.icon}"></i><div><b>${esc(s.name)}</b><br><span class="mut sm">${esc(s.handle || "Open in a new tab")}</span></div></a>`
      : `<div class="card ct off rv" aria-disabled="true"><i class="${s.icon}"></i><div><b>${esc(s.name)}</b><br><span class="mut sm">Link not added yet</span></div></div>`;
  L.innerHTML =
    (PERSONAL.email
      ? `<button class="card ct rv" data-copy="${esc(PERSONAL.email)}" data-msg="Email copied"><i class="fa-solid fa-envelope"></i><div><b>Email</b><br><span class="mut sm">${esc(PERSONAL.email)} (select to copy)</span></div></button>`
      : "") +
    ["telegram", "facebook", "tiktok"].map((k) => card(SOCIAL[k])).join("");
})();
