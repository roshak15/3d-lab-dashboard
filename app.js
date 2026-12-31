const PROJECTS = [
  {
    id: "vmware-networking-3d",
    title: "Multi-Hypervisor & Kontejnery — 3D Síťová laboratoř",
    category: "virtualization",
    categoryLabel: "Virtualizace",
    accent: "#22c55e",
    thumb: "assets/thumbs/vmware_networking.webp?v=2",
    url: "https://roshak15.github.io/vmware-networking-3d/",
    repo: "https://github.com/roshak15/vmware-networking-3d",
    desc: "4vrstvý 3D simulátor s přepínačem VMware Workstation Pro, Microsoft Hyper-V a Linux KVM / libvirt (Routed, Macvtap, WinNAT, AllowManagementOS). Nad Linux VM lze přes boční konfigurátor přidávat kontejnery Docker, Podman i LXC s validací kolizí portů a 2-úrovňovým DNAT.",
    tags: ["VMware / Hyper-V / KVM", "Docker / Podman / LXC", "Konfigurátor portů", "2-Level DNAT"],
  },
  {
    id: "supermicro-proxmox-rack-3d",
    title: "Supermicro AS-1115CS-TNR & Proxmox VE 18U Rack",
    category: "virtualization",
    categoryLabel: "Virtualizace",
    accent: "#38bdf8",
    thumb: "assets/thumbs/supermicro_proxmox.webp?v=1",
    url: "https://roshak15.github.io/supermicro-proxmox-rack-3d/",
    repo: "https://github.com/roshak15/supermicro-proxmox-rack-3d",
    desc: "Kompletní 18U 19\" serverový rack se 3 uzly, vysouvací a rozebíratelný 1U server Supermicro H13SSW (19 dílů), živá simulace Proxmox VE clusteru (Live Migration, PSU failover), 3D airflow, SVG blokové schéma a kvíz.",
    tags: ["18U Rack", "Proxmox VE", "H13SSW", "Live Migration"],
  },
  {
    id: "fortigate-200g-3d",
    title: "Fortinet FortiGate 200G — 3D CAD Teardown",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/fortigate_200g.webp?v=1",
    url: "https://roshak15.github.io/fortigate-200g-3d/",
    repo: "https://github.com/roshak15/fortigate-200g-3d",
    desc: "Interaktivní rozebíratelný 3D model NGFW firewallu FG-200G / FG-201G (21 dílů dle datasheetu, QSG a SP5/NP7Lite + CP10 Fast Path dokumentace) s přepínačem volitelného 480 GB SSD, Cycles rendery a 360° videem.",
    tags: ["FG-200G / 201G", "SP5 / NP7Lite", "Exploded View", "360° MP4"],
  },
  {
    id: "paloalto-pa-3410-3d",
    title: "Palo Alto Networks PA-3410 — 3D Hardware & Simulátor",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/paloalto_pa3410.webp?v=1",
    url: "https://roshak15.github.io/paloalto-pa-3410-3d/",
    repo: "https://github.com/roshak15/paloalto-pa-3410-3d",
    desc: "1RU NGFW firewall (12 uzlů): SP3 12jádrový SoC, 26portový Switch ASIC, 480 GB SSD, 2× 450 W PSU s failoverem, režimy HA Active / ZTP / Fan Fault, vektorové SVG schéma Management vs. Data Plane a WebAudio ventilátory.",
    tags: ["PA-3410", "SP3 SoC", "PSU & Fan Failover", "SVG Schéma"],
  },
  {
    id: "mikrotik-ccr2216-3d",
    title: "MikroTik CCR2216-1G-12XS-2XQ — 3D 100G Teardown",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/mikrotik_ccr2216.webp?v=1",
    url: "https://roshak15.github.io/mikrotik-ccr2216-3d/",
    repo: "https://github.com/roshak15/mikrotik-ccr2216-3d",
    desc: "100G Cloud Core Router (15 komponent): CPU AL73400, přepínací ASIC Marvell 98DX8525, 2× QSFP28 + 12× SFP28, simulace 1+1 Hot-Swap PSU (12POW150), 4× ventilátorů, L3HW offloading vs. CPU routing a interaktivní SVG blokové schéma.",
    tags: ["100G QSFP28", "L3HW 98DX8525", "Hot-Swap PSU", "Diagnostika"],
  },
  {
    id: "mikrotik-crs518-3d",
    title: "MikroTik CRS518-16XS-2XQ-RM — 3D Switch Lab",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/mikrotik_crs518.webp?v=1",
    url: "https://roshak15.github.io/mikrotik-crs518-3d/",
    repo: "https://github.com/roshak15/mikrotik-crs518-3d",
    desc: "1U podnikový switch (1,2 Tbps Aldrin2 98DX8525, 2× 100G QSFP28, 16× 25G SFP28) s 3D animací vysunutí PSU/FAN hot-swap modulů, prouděním vzduchu, testem L3HW (600 Gbps vs. 0,45 Gbps CPU) a ukázkami RouterOS v7 CLI.",
    tags: ["25G/100G Switch", "Hot-Swap PSU/FAN", "L3HW / MLAG", "RouterOS v7"],
  },
  {
    id: "unifi-u7pro-flex25g-3d",
    title: "UniFi U7 Pro & USW-Flex-2.5G-8-PoE — 3D Topologie",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/unifi_u7pro_flex25g.webp?v=1",
    url: "https://roshak15.github.io/unifi-u7pro-flex25g-3d/",
    repo: "https://github.com/roshak15/unifi-u7pro-flex25g-3d",
    desc: "Rozebíratelné 3D modely Wi-Fi 7 AP (U7 Pro) a 2.5G PoE switche (USW-Flex-2.5G-8-PoE) plus propojená SDN topologie s animovanými PoE/datovými pulzy, výpočtem PoE rozpočtu (16–196 W) a 360° videem.",
    tags: ["Wi-Fi 7", "2.5G PoE", "SDN Topologie", "Exploded View"],
  },
  {
    id: "tplink-tl-wr841n-3d",
    title: "TP-Link TL-WR841N (v14) — 3D CAD Teardown",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/tplink_wr841n.webp?v=1",
    url: "https://roshak15.github.io/tplink-tl-wr841n-3d/",
    repo: "https://github.com/roshak15/tplink-tl-wr841n-3d",
    desc: "Rozebíratelný 3D CAD model klasického N300 routeru podle oficiální dokumentace v14: perleťový kryt s drážkami a logem, přední LED světlovody, 2× 5 dBi antény, MediaTek MT7628NN, modrý WAN + 4× oranžový LAN a 360° video.",
    tags: ["Exploded View", "MT7628NN", "UV Textury", "360° MP4"],
  },
  {
    id: "mikrotik-hap-ax2-3d",
    title: "MikroTik hAP ax² — 3D CAD Teardown",
    category: "hardware",
    categoryLabel: "Hardware 3D",
    accent: "#38bdf8",
    thumb: "assets/thumbs/mikrotik_hap_ax2.webp?v=1",
    url: "https://roshak15.github.io/mikrotik-hap-ax2-3d/",
    repo: "https://github.com/roshak15/mikrotik-hap-ax2-3d",
    desc: "Detailní rozebíratelný 3D model svislého Tower Case routeru C52iG-5HaxD2HaxD-TC (9 dílů): průhledný polykarbonátový stojánek, pasivní hliníkový chladič, IPQ-6010, QCA8075, 4× Wi-Fi 6 PIFA antény a Cycles rendery.",
    tags: ["Exploded View", "IPQ-6010", "Wi-Fi 6", "360° MP4"],
  },
  {
    id: "mikrotik-packet-flow-3d",
    title: "MikroTik RouterOS v7 — 3D Packet Flow",
    category: "networking",
    categoryLabel: "Sítě & Protokoly",
    accent: "#a855f7",
    thumb: "assets/thumbs/mikrotik_packet_flow.webp?v=2",
    url: "https://roshak15.github.io/mikrotik-packet-flow-3d/",
    repo: "https://github.com/roshak15/mikrotik-packet-flow-3d",
    desc: "Synchronizace rozebíratelného 3D MikroTiku s klikatelným SVG diagramem RouterOS v7 Packet Flow: 5 scénářů (SRC-NAT, DST-NAT, Input, Output, Bridge HW Offload ON vs. OFF mezi Switch PPE a ARM CPU).",
    tags: ["RouterOS v7", "HW Offload", "SRC/DST-NAT", "SVG + 3D"],
  },
  {
    id: "mikrotik-home-packet-tracer-3d",
    title: "3D Simulátor domácí sítě (Packet Tracer & Wireshark)",
    category: "networking",
    categoryLabel: "Sítě & Protokoly",
    accent: "#a855f7",
    thumb: "assets/thumbs/home_packet_tracer.webp?v=2",
    url: "https://roshak15.github.io/mikrotik-home-packet-tracer-3d/",
    repo: "https://github.com/roshak15/mikrotik-home-packet-tracer-3d",
    desc: "Průřez dvoupatrovým domem (Router, Switch, AP2, NAS, Smart TV, PC, Internet) propojený se živým 4vrstvým TCP/IP zásobníkem a Mini-Wireshark inspektorem hlaviček se zvýrazněním změn (MAC, TTL, NAT).",
    tags: ["TCP/IP", "Mini-Wireshark", "ARP / NAT / Wi-Fi", "4. ročník SŠ"],
  },
];

const gridEl = document.getElementById("projects-grid");
const searchInput = document.getElementById("search-input");
const chipBtns = Array.from(document.querySelectorAll("#filter-chips .chip"));

let activeCat = "all";
let query = "";

function render() {
  const q = query.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    if (activeCat !== "all" && p.category !== activeCat) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.desc} ${p.categoryLabel} ${p.tags.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    gridEl.innerHTML = `<div class="empty-state glass">Žádný podprojekt neodpovídá filtru „${query}“. Zkus vymazat hledání nebo přepnout kategorii na <strong>Vše</strong>.</div>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map(
      (p) => `
      <article class="card glass" style="--card-accent:${p.accent}">
        <a class="thumb-wrap" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Otevřít ${p.title}">
          <img src="${p.thumb}" alt="Náhled projektu ${p.title}" loading="lazy" />
          <span class="cat-badge">${p.categoryLabel}</span>
          <span class="status-badge"><span class="status-dot"></span>Live</span>
        </a>
        <div class="card-body">
          <h2 class="card-title">${p.title}</h2>
          <p class="card-desc">${p.desc}</p>
          <div class="tags">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="card-actions">
            <a class="btn-open" href="${p.url}" target="_blank" rel="noopener noreferrer">Otevřít 3D aplikaci ↗</a>
            <a class="btn-repo" href="${p.repo}" target="_blank" rel="noopener noreferrer" title="Zdrojový kód na GitHubu">GitHub</a>
          </div>
        </div>
      </article>`
    )
    .join("");
}

chipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCat = btn.dataset.cat;
    chipBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    render();
  });
});

searchInput.addEventListener("input", (e) => {
  query = e.target.value;
  render();
});

render();
