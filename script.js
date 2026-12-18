(() => {
  const cfg = window.CUNAHPRUSAK_CONFIG || {};
  const wa = String(cfg.whatsappNumber || "62895428423781").replace(/\D/g, "");
  const $ = (id) => document.getElementById(id);
  const grid = $("catalog-grid"), brandSelect = $("brand"), search = $("search");
  let hpData = [], selectedLocation = "";
  const rupiah = n => Number(n || 0).toLocaleString("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0});
  function safe(s){return String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function render(){
    const q = search.value.trim().toLowerCase(), b = brandSelect.value;
    const rows = hpData.filter(x => (!b || x.merek === b) && (!q || `${x.merek} ${x.tipe_hp}`.toLowerCase().includes(q)));
    $("data-count").textContent = `${rows.length.toLocaleString("id-ID")} varian`;
    if(!rows.length){grid.innerHTML = `<div class="empty">${hpData.length ? "Tipe HP tidak ditemukan. Coba kata kunci lain." : "Database tipe HP belum diisi. Tambahkan data ke file data/hp.json untuk menampilkan katalog."}</div>`;return;}
    grid.innerHTML = rows.map(x => {
      const img = x.gambar || x.image_url || "";
      const imageHtml = img ? `<img src="${safe(img)}" alt="${safe(x.merek)} ${safe(x.tipe_hp)}" loading="lazy" onerror="this.remove()">` : `<div class="device-placeholder" role="img" aria-label="Ilustrasi HP"></div>`;
      const specs = [x.ram_gb ? `RAM ${x.ram_gb} GB` : "", x.internal_gb ? `Internal ${x.internal_gb} GB` : ""].filter(Boolean).map(v=>`<span>${safe(v)}</span>`).join("");
      const price = x.harga_rp ? `<div class="price">Info harga: ${rupiah(x.harga_rp)}</div>` : "";
      return `<article class="phone-card"><div class="device-image">${imageHtml}</div><div class="phone-info"><small>${safe(x.merek || "Android")}</small><h3>${safe(x.tipe_hp || "Tipe HP")}</h3><div class="spec">${specs}</div>${price}</div></article>`;
    }).join("");
  }
  async function load(){
    try{
      const res = await fetch(cfg.hpDataUrl || "data/hp.json", {cache:"no-store"});
      if(!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json(); hpData = Array.isArray(raw) ? raw : (raw.data || []);
      const brands = [...new Set(hpData.map(x=>x.merek).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"id"));
      brandSelect.innerHTML = `<option value="">Semua merek</option>` + brands.map(b=>`<option value="${safe(b)}">${safe(b)}</option>`).join("");
      render();
    }catch(e){grid.innerHTML = `<div class="empty">Data belum dapat dimuat. Periksa file <b>data/hp.json</b> dan pastikan website dibuka melalui GitHub Pages/Live Server.</div>`;$("data-count").textContent="Data belum tersedia";}
  }
  search.addEventListener("input",render); brandSelect.addEventListener("change",render);
  $("year").textContent = new Date().getFullYear();
  function message(){return `Halo Cunahprusak Pekanbaru, saya ingin bertanya/menawarkan IC.\n\nLokasi saya: ${selectedLocation || "Belum dibagikan"}\nMohon informasi lebih lanjut.\nTerima kasih.`;}
  function openWa(){window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`,"_blank","noopener");}
  $("wa-btn").addEventListener("click",openWa);
  $("header-wa").href=`https://wa.me/${wa}`; $("header-wa").target="_blank"; $("header-wa").rel="noopener";
  $("location-btn").addEventListener("click",()=>{
    const status=$("location-status");
    if(!navigator.geolocation){status.textContent="Browser tidak mendukung fitur lokasi.";return;}
    status.textContent="Meminta izin lokasi…";
    navigator.geolocation.getCurrentPosition(pos=>{const {latitude,longitude}=pos.coords;selectedLocation=`https://www.google.com/maps?q=${latitude},${longitude}`;status.textContent="Lokasi berhasil disiapkan. Tekan Chat WhatsApp untuk mengirim tautannya.";},err=>{status.textContent=err.code===1?"Izin lokasi ditolak. Kamu tetap bisa menghubungi admin tanpa lokasi.":"Lokasi tidak berhasil diambil. Coba lagi atau kirim lokasi manual.";},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});
  });
  load();
})();
