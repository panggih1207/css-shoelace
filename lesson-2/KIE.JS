// simple data-driven mission cards
const missions = [
  { title: "Artemis Echo", role: "Lunar Mission", img: "https://images.unsplash.com/photo-1473106630085-503d2a7b0b92?auto=format&fit=crop&w=800&q=60", excerpt: "Crewed lunar sortie to test landing tech." },
  { title: "Voyager Next", role: "Deep Space Probe", img: "https://images.unsplash.com/photo-1435224654926-ecc9f7fa028c?auto=format&fit=crop&w=800&q=60", excerpt: "Interstellar probe for heliosphere mapping." },
  { title: "Orbital Lab 3", role: "Station Resupply", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=60", excerpt: "Cargo and science modules to station." },
  { title: "ExoCam", role: "Planetary Camera", img: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=800&q=60", excerpt: "High-res imaging for exoplanet atmospheres." },
  { title: "Ion Drive Test", role: "Propulsion R&D", img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=60", excerpt: "Testing next-gen ion thruster." },
  { title: "Solar Sail Alpha", role: "Demo", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=700&q=60", excerpt: "Light-driven propulsion demo in LEO." },
  { title: "Mars Rover Beta", role: "Surface Rover", img: "https://images.unsplash.com/photo-1517976487492-6b2baf8b0f7b?auto=format&fit=crop&w=800&q=60", excerpt: "Next-gen instruments for geology." },
  { title: "Comet Chaser", role: "Flyby Mission", img: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800&q=60", excerpt: "Study primitive comet materials." }
];

const grid = document.getElementById('missions-grid');
if (grid) {
  missions.forEach(m => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <div class="thumb" style="background-image:url('${m.img}')"></div>
      <div>
        <h3>${m.title}</h3>
        <div class="badge-role">${m.role}</div>
        <p style="margin-top:10px">${m.excerpt}</p>
      </div>
    `;
    grid.appendChild(el);
  });
}
