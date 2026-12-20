// Gemeinsame Funktionen: Menü, Konfiguration
window.GV = {
  SUPABASE_URL: "https://qhojuutuciocbtkcfeec.supabase.co",
  KEY: "sb_publishable_AaW72r1qCVr73xCWxal1ZQ_9IhNkQ9j",
  WHATSAPP: "4915567268769",
  CAL_LINK: "geldverstaendlich/kennenlernen"
};
GV.fn = (name) => GV.SUPABASE_URL + "/functions/v1/" + name;
GV.headers = () => ({ "Content-Type": "application/json", apikey: GV.KEY, Authorization: "Bearer " + GV.KEY });

// Herkunft des Besuchs (ohne Cookies): erster Treffer pro Browser-Tab
// Eigene Links: geldverstaendlich.de/?von=tiktok  (auch utm_source wird erkannt)
GV.quelle = (function () {
  const KEY = "gv_quelle";
  const clean = v => String(v || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
  let q = null;
  try { q = sessionStorage.getItem(KEY); } catch (_) {}
  if (!q) {
    const p = new URLSearchParams(location.search);
    q = clean(p.get("von") || p.get("utm_source"));
    if (!q && /^\/(hallo|e)\//.test(location.pathname)) q = "empfehlung";
    if (!q && document.referrer) {
      let host = "";
      try { host = new URL(document.referrer).hostname.replace(/^www\./, ""); } catch (_) {}
      if (host && !/geldverstaendlich\./.test(host)) {
        const map = [["tiktok", "tiktok"], ["instagram", "instagram"], ["facebook", "facebook"], ["fb.", "facebook"], ["linkedin", "linkedin"],
                     ["youtube", "youtube"], ["google", "google"], ["bing", "bing"], ["duckduckgo", "duckduckgo"], ["ecosia", "ecosia"], ["whatsapp", "whatsapp"]];
        const hit = map.find(([k]) => host.includes(k));
        q = hit ? hit[1] : clean(host.split(".").slice(-2, -1)[0]) || "verweis";
      }
    }
    q = q || "direkt";
    try { sessionStorage.setItem(KEY, q); } catch (_) {}
  }
  return () => q;
})();

document.addEventListener("DOMContentLoaded", () => {
  const t = document.querySelector(".nav-toggle"), n = document.querySelector(".nav");
  if (t && n) t.addEventListener("click", () => { const o = n.classList.toggle("open"); t.setAttribute("aria-expanded", o); });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});
