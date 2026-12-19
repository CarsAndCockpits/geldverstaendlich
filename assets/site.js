// Gemeinsame Funktionen: Menü, Konfiguration
window.GV = {
  SUPABASE_URL: "https://qhojuutuciocbtkcfeec.supabase.co",
  KEY: "sb_publishable_AaW72r1qCVr73xCWxal1ZQ_9IhNkQ9j",
  WHATSAPP: "4915567268769",
  CAL_LINK: "geldverstaendlich/kennenlernen"
};
GV.fn = (name) => GV.SUPABASE_URL + "/functions/v1/" + name;
GV.headers = () => ({ "Content-Type": "application/json", apikey: GV.KEY, Authorization: "Bearer " + GV.KEY });

document.addEventListener("DOMContentLoaded", () => {
  const t = document.querySelector(".nav-toggle"), n = document.querySelector(".nav");
  if (t && n) t.addEventListener("click", () => { const o = n.classList.toggle("open"); t.setAttribute("aria-expanded", o); });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});
