const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRnzQPtgrYGchIXbfua9j9NjamGbQZaaxwaA1bssx4az7g8OWeLRnoVaNq4nuz1JxYzyYVTLMS3HMu9/pub?output=csv";

async function loadVideos() {
  try {
    const resp = await fetch(sheetURL, { cache: "no-store" });
    const text = await resp.text();

    const urlRegex = /(https?:\/\/[^\s,"']+)/g;
    const found = [];
    for (const m of text.matchAll(urlRegex)) {
      if (m[1]) found.push(m[1].trim());
    }

    let urls = found.length ? found : text.split("\n").map(r => r.trim()).filter(Boolean);
    urls = urls.map(u => u.replace(/^"+|"+$/g, "").replace(/\r/g, "").trim()).filter(u => u.startsWith("http"));

    const uniq = Array.from(new Set(urls));

    // Index asli = nomor judul
    return uniq.map((link, i) => ({
      src: link,
      index: i,
      title: `💕 ASUPAN +62 CROT 💦 ${i}`
    }));
  } catch (e) {
    console.error("Gagal load dari Google Sheets:", e);
    return [];
  }
}
