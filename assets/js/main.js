// ---------- Configuration ----------
const CONFIG = {
  name: "Optic Ammar",
  phoneHuman: "0773397193",
  phoneTel: "tel:0773397193",
  whatsappIntl: "212773397193", // 0->+212 & remove spaces
  addressShort: "JG49+WWR, Casablanca",
  mapEmbed: "https://www.google.com/maps?q=JG49+WWR,%20Casablanca&output=embed",
  mapDir: "https://www.google.com/maps/dir/?api=1&destination=JG49%2BWWR%2C%20Casablanca",
  timezone: "Africa/Casablanca",
  banner: {
    enabled: true,
    text: "🎯 Contrôle de vue offert ce mois‑ci — Prenez rendez‑vous !",
  },
  // Opening hours: 0=Dimanche ... 6=Samedi
  hours: {
    0: [], // Sunday closed
    1: [ ["10:00","13:00"], ["15:00","21:00"] ],
    2: [ ["10:00","13:00"], ["15:00","21:00"] ],
    3: [ ["10:00","13:00"], ["15:00","21:00"] ],
    4: [ ["10:00","13:00"], ["15:00","21:00"] ],
    5: [ ["10:00","13:00"], ["15:00","21:00"] ],
    6: [ ["10:00","13:00"], ["15:00","21:00"] ],
  },
};

// ---------- Helpers ----------
function casablancaNow(){
  const now = new Date();
  // get time in Africa/Casablanca
  const fmt = new Intl.DateTimeFormat('fr-MA', { timeZone: CONFIG.timezone, hour12:false,
    year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit', second:'2-digit'});
  const parts = fmt.formatToParts(now).reduce((acc,p)=>{acc[p.type]=p.value;return acc;},{});
  // Build a Date object in local timezone representing Casa time
  const casa = new Date(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`);
  // Attach weekday in Casa
  const weekday = new Intl.DateTimeFormat('fr-MA', { timeZone: CONFIG.timezone, weekday:'short' }).format(now);
  casa.__weekdayIdx = new Intl.DateTimeFormat('en', { timeZone: CONFIG.timezone, weekday:'short' })
    .formatToParts(now).find(p=>p.type==='weekday').value; // e.g., Mon
  // Map weekday to index: Sun=0..Sat=6
  const map = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  casa.__weekday = new Intl.DateTimeFormat('fr-MA', { timeZone: CONFIG.timezone, weekday:'long'}).format(now);
  casa.__weekdayIndex = map[new Intl.DateTimeFormat('en', { timeZone: CONFIG.timezone, weekday:'short'}).format(now)];
  return casa;
}

function hmToMinutes(hm){
  const [h,m] = hm.split(':').map(Number);
  return h*60 + m;
}

function isOpenAt(date){
  const dayIdx = date.__weekdayIndex;
  const minutes = date.getHours()*60 + date.getMinutes();
  const intervals = CONFIG.hours[dayIdx] || [];
  for(const [start,end] of intervals){
    if (minutes >= hmToMinutes(start) && minutes < hmToMinutes(end)) return true;
  }
  return false;
}

function todayHoursText(dayIdx){
  const intervals = CONFIG.hours[dayIdx] || [];
  if(!intervals.length) return "Fermé";
  return intervals.map(i=>`${i[0]}–${i[1]}`).join(" & ");
}

// ---------- UI Initialization ----------
function initBanner(){
  const el = document.getElementById("promo-banner");
  if(!el) return;
  if(CONFIG.banner.enabled){
    el.querySelector("span").textContent = CONFIG.banner.text;
    el.classList.remove("hidden");
  } else {
    el.classList.add("hidden");
  }
}

function initOpenStatus(){
  const now = casablancaNow();
  const statusEl = document.getElementById("open-status");
  const todayEl = document.getElementById("today-hours");
  const isOpen = isOpenAt(now);
  if(isOpen){
    statusEl.textContent = "Ouvert maintenant";
    statusEl.className = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium badge-open";
    document.documentElement.setAttribute("data-open", "true");
  }else{
    statusEl.textContent = "Fermé pour le moment";
    statusEl.className = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium badge-closed";
    document.documentElement.setAttribute("data-open", "false");
  }
  todayEl.textContent = todayHoursText(now.__weekdayIndex);
}

function initNumbers(){
  // Header & sticky bar actions
  const telLinks = document.querySelectorAll("[data-action='call']");
  telLinks.forEach(a=>a.href = CONFIG.phoneTel);
  const waLinks = document.querySelectorAll("[data-action='whatsapp']");
  waLinks.forEach(a=>a.href = `https://wa.me/${CONFIG.whatsappIntl}`);
  const dirLinks = document.querySelectorAll("[data-action='directions']");
  dirLinks.forEach(a=>a.href = CONFIG.mapDir);
}

function initMap(){
  const iframe = document.getElementById("gmap");
  if(iframe) iframe.src = CONFIG.mapEmbed;
}

function initCarousel(){
  const track = document.querySelector(".carousel-track");
  if(!track) return;
  const items = document.querySelectorAll(".carousel-item");
  let idx = 0;
  setInterval(()=>{
    idx = (idx + 1) % items.length;
    track.style.transform = `translateX(-${idx*100}%)`;
  }, 5000);
}

function initLightbox(){
  document.querySelectorAll("[data-lightbox]").forEach(img=>{
    img.addEventListener("click", ()=>{
      const src = img.getAttribute("src");
      const overlay = document.createElement("div");
      overlay.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;z-index:9999;";
      const image = document.createElement("img");
      image.src = src;
      image.alt = img.alt || "";
      image.style.cssText="max-width:90vw;max-height:90vh;border-radius:1rem";
      overlay.appendChild(image);
      overlay.addEventListener("click", ()=> document.body.removeChild(overlay));
      document.body.appendChild(overlay);
    });
  });
}

function initForm(){
  const form = document.getElementById("rdv-form");
  if(!form) return;
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name = form.querySelector("#name").value.trim();
    const phone = form.querySelector("#phone").value.trim();
    const time = form.querySelector("#time").value.trim();
    const msg = form.querySelector("#message").value.trim();
    const text = encodeURIComponent(`Bonjour, je souhaite un rendez-vous.\nNom: ${name}\nTéléphone: ${phone}\nCréneau souhaité: ${time}\nMessage: ${msg}`);
    window.open(`https://wa.me/${CONFIG.whatsappIntl}?text=${text}`, "_blank");
  });
}

function buildHoursTable(){
  const table = document.getElementById("hours-table");
  if(!table) return;
  const days = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
  for(let i=0;i<7;i++){
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="py-2 pr-4 text-slate-700">${days[i]}</td>
                    <td class="py-2 font-medium">${todayHoursText(i)}</td>`;
    table.appendChild(tr);
  }
}

// ---------- On DOM Ready ----------
document.addEventListener("DOMContentLoaded", ()=>{
  initBanner();
  initOpenStatus();
  initNumbers();
  initMap();
  initCarousel();
  initLightbox();
  initForm();
  buildHoursTable();
});