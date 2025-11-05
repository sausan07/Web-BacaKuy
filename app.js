// app.js — shared dataset + helpers for index.html, books.html, detail.html

const BOOKS = [
  {
    id: "b001",
    title: "Sebuah Seni untuk Bersikap Bodo Amat",
    author: "Mark Manson",
    category: "Self-Help",
    year: 2016,
    cover: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=900",
    desc: "Buku pengembangan diri yang menantang asumsi konvensional soal kebahagiaan dan ekspektasi.",
    details: "Pembahasan praktis tentang bagaimana fokus pada hal yang penting dan menerima keterbatasan diri."
  },
  {
    id: "b002",
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Fiksi",
    year: 2005,
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=900",
    desc: "Novel inspiratif tentang persahabatan, pendidikan, dan semangat hidup di Belitung.",
    details: "Kisah rombongan siswa dan guru mereka yang penuh warna, haru, dan humor."
  },
  {
    id: "b003",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    year: 2018,
    cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900",
    desc: "Panduan praktis membangun kebiasaan kecil yang berdampak besar.",
    details: "Strategi berbasis riset untuk mengganti kebiasaan buruk dengan kebiasaan baik melalui sistem bertahap."
  },
  {
    id: "b004",
    title: "Arus",
    author: "Ika Natassa",
    category: "Fiksi",
    year: 2019,
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=900",
    desc: "Kumpulan cerita tentang cinta, kehidupan, dan pencarian diri.",
    details: "Prosa modern yang hangat, cocok untuk pembaca yang suka roman dan refleksi."
  },
  {
    id: "b005",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Non-Fiksi",
    year: 2011,
    cover: "https://images.unsplash.com/photo-1523475496153-3d6ccf4b6f51?q=80&w=900",
    desc: "Karya penting tentang dua sistem berpikir manusia: cepat dan lambat.",
    details: "Penjelasan ilmiah dan aplikasi praktis tentang bias kognitif dan pengambilan keputusan."
  },
  {
    id: "b006",
    title: "Pulang",
    author: "Tere Liye",
    category: "Fiksi",
    year: 2019,
    cover: "https://images.unsplash.com/photo-1476958526483-36efcaa80f58?q=80&w=900",
    desc: "Novel menyentuh tentang perjalanan, kehilangan, dan arti 'rumah'.",
    details: "Bahasa yang mudah diikuti dan cerita yang emosional."
  }
];

// localStorage keys
const LS_LIKED = "books_liked_v1";
const LS_BOOKMARK = "books_bookmark_v1";

function getLiked(){ return JSON.parse(localStorage.getItem(LS_LIKED) || "{}") }
function getBookmarked(){ return JSON.parse(localStorage.getItem(LS_BOOKMARK) || "{}") }
function setLiked(obj){ localStorage.setItem(LS_LIKED, JSON.stringify(obj)) }
function setBookmarked(obj){ localStorage.setItem(LS_BOOKMARK, JSON.stringify(obj)) }

function el(tag, cls){ const e=document.createElement(tag); if(cls) e.className=cls; return e }

// ---------- Index page helpers ----------
function renderFeaturedInto(selector){
  const container = document.querySelector(selector);
  if(!container) return;
  const featured = BOOKS.slice(0,4);
  featured.forEach(b=>{
    const item = el("div","featured-item");
    item.innerHTML = `
      <img src="${b.cover}" alt="${b.title}" />
      <div>
        <div style="font-weight:700">${b.title}</div>
        <div style="font-size:0.9rem;color:var(--muted)">${b.author} • ${b.year}</div>
      </div>
      <div style="margin-left:auto">
        <a class="btn" href="detail.html?id=${b.id}">Lihat</a>
      </div>
    `;
    container.appendChild(item);
  })
}

// ---------- Books page helpers ----------
function renderBooksGrid(selector, opts = {}){
  const container = document.querySelector(selector);
  if(!container) return;
  container.innerHTML = "";
  const liked = getLiked();
  const bookmarked = getBookmarked();
  const query = (opts.query||"").toLowerCase();
  const category = opts.category||"All";

  const list = BOOKS.filter(b=>{
    const matchesCategory = category==="All" || b.category===category;
    const matchesQuery = b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query) || b.desc.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if(list.length===0){
    container.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--muted)">Tidak ada buku sesuai pencarian.</div>`;
    return;
  }

  list.forEach(b=>{
    const card = el("div","card");
    card.innerHTML = `
      <div class="cover" style="background-image:url('${b.cover}')"></div>
      <div class="body">
        <div>
          <div class="title">${b.title}</div>
          <div class="meta">${b.author} • ${b.year} • <span class="badge">${b.category}</span></div>
          <div style="color:var(--muted);font-size:0.95rem">${b.desc}</div>
        </div>
        <div class="card-actions">
          <div style="display:flex;gap:0.5rem;align-items:center">
            <button class="icon-btn" data-like="${b.id}">${ liked[b.id] ? "❤️ Liked" : "🤍 Like" }</button>
            <button class="icon-btn" data-bookmark="${b.id}">${ bookmarked[b.id] ? "🔖 Saved" : "📑 Save" }</button>
          </div>
          <div>
            <a class="btn" href="detail.html?id=${b.id}">Detail →</a>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  })
}

// attach delegation for like/bookmark on books page
function attachBooksActions(gridSelector){
  const container = document.querySelector(gridSelector);
  if(!container) return;
  container.addEventListener("click",(e)=>{
    const likeId = e.target.dataset.like;
    const bmId = e.target.dataset.bookmark;
    if(likeId){
      const liked = getLiked();
      liked[likeId] = !liked[likeId];
      setLiked(liked);
      // re-render current page (preserve search/filter)
      const searchInput = document.getElementById("searchInput");
      const activeCategory = document.querySelector(".filter-btn.active");
      renderBooksGrid("#booksGrid",{ query: searchInput ? searchInput.value : "", category: activeCategory ? activeCategory.dataset.category : "All" });
    }
    if(bmId){
      const bookmarked = getBookmarked();
      bookmarked[bmId] = !bookmarked[bmId];
      setBookmarked(bookmarked);
      const searchInput = document.getElementById("searchInput");
      const activeCategory = document.querySelector(".filter-btn.active");
      renderBooksGrid("#booksGrid",{ query: searchInput ? searchInput.value : "", category: activeCategory ? activeCategory.dataset.category : "All" });
    }
  })
}

// ---------- Detail page helpers ----------
function renderDetailFromQuery(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const target = BOOKS.find(b=>b.id===id);
  const container = document.querySelector("#detailRoot");
  if(!container) return;
  if(!target){
    container.innerHTML = `<div style="padding:2rem;color:var(--muted)">Buku tidak ditemukan. <a href="books.html">Lihat koleksi</a></div>`;
    return;
  }
  const liked = getLiked();
  const bookmarked = getBookmarked();
  container.innerHTML = `
    <div class="detail-card">
      <img src="${target.cover}" alt="${target.title}" style="width:100%;border-radius:8px;object-fit:cover;margin-bottom:0.6rem;height:260px" />
      <h2>${target.title}</h2>
      <div class="meta">${target.author} • ${target.year} • <span class="badge">${target.category}</span></div>
      <p style="margin-top:0.75rem;color:var(--muted)">${target.desc}</p>
      <div style="margin-top:1rem">${target.details}</div>
      <div style="margin-top:1.25rem;display:flex;gap:0.5rem">
        <button class="btn" id="likeDetail">${ liked[id] ? "❤️ Liked" : "🤍 Like" }</button>
        <button class="btn" id="bmDetail">${ bookmarked[id] ? "🔖 Saved" : "📑 Save" }</button>
        <a class="btn" href="books.html">← Kembali ke daftar</a>
      </div>
    </div>
  `;

  // attach events
  document.getElementById("likeDetail").addEventListener("click",()=>{
    const lk = getLiked();
    lk[id] = !lk[id];
    setLiked(lk);
    renderDetailFromQuery();
  });
  document.getElementById("bmDetail").addEventListener("click",()=>{
    const bm = getBookmarked();
    bm[id] = !bm[id];
    setBookmarked(bm);
    renderDetailFromQuery();
  });
}

// ---------- Utility: populate category buttons ----------
function populateCategoryControls(rootSelector){
  const root = document.querySelector(rootSelector);
  if(!root) return;
  const cats = ["All", ...Array.from(new Set(BOOKS.map(b=>b.category)))];
  cats.forEach(c=>{
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.textContent = c;
    btn.dataset.category = c;
    if(c==="All") btn.classList.add("active");
    root.appendChild(btn);
  })
}
