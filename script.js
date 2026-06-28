/* =============================================
   MAHSASHOP — script.js
   ============================================= */

const PRODUCTS = {

  fighters: [
    {
      id: "f1",
      name: "F-35 Lightning II",
      category: "fighters",
      price: 1,
      badge: "STEALTH",
      desc: "5th-generation multirole stealth fighter. Advanced avionics, supersonic speed, and all-weather capability.",
      img: "https://images.unsplash.com/photo-1608236415053-8c47b4d4b0ba?w=600&q=80"
    },
    {
      id: "f2",
      name: "Eurofighter Typhoon",
      category: "fighters",
      price: 1,
      badge: "AGILE",
      desc: "Twin-engine canard-delta multirole fighter built for air superiority and precision ground attack.",
      img: "https://images.unsplash.com/photo-1540479859555-17af45c78602?w=600&q=80"
    },
    {
      id: "f3",
      name: "Saab JAS 39 Gripen",
      category: "fighters",
      price: 1,
      badge: "NORDIC",
      desc: "Lightweight multirole fighter with exceptional agility, low operating cost, and NATO compatibility.",
      img: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=600&q=80"
    },
    {
      id: "f4",
      name: "Dassault Rafale",
      category: "fighters",
      price: 1,
      badge: "FRENCH",
      desc: "Twin-engine omnirole combat aircraft with fly-by-wire and active electronically scanned array radar.",
      img: "https://images.unsplash.com/photo-1610642372651-fe6e7bc4ab37?w=600&q=80"
    },
    {
      id: "f5",
      name: "F-14 Tomcat",
      category: "fighters",
      price: 1,
      badge: "LEGEND",
      desc: "Iconic variable-sweep wing naval air superiority fighter. Made famous by Top Gun.",
      img: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&q=80"
    },
    {
      id: "f6",
      name: "F-22 Raptor",
      category: "fighters",
      price: 1,
      badge: "DOMINANT",
      desc: "America's premier air superiority stealth fighter. Supercruise capable with thrust vectoring.",
      img: "https://images.unsplash.com/photo-1562280963-8a5475740a10?w=600&q=80"
    },
    {
      id: "f7",
      name: "Su-57 Felon",
      category: "fighters",
      price: 1,
      badge: "STEALTH",
      desc: "Russia's 5th-gen stealth multirole fighter with supercruise and internal weapons bays.",
      img: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=600&q=80"
    },
    {
      id: "f8",
      name: "F/A-18 Hornet",
      category: "fighters",
      price: 1,
      badge: "CARRIER",
      desc: "Twin-engine carrier-based multirole strike fighter used by the Blue Angels aerobatic team.",
      img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=600&q=80"
    },
    {
      id: "f9",
      name: "MiG-29 Fulcrum",
      category: "fighters",
      price: 1,
      badge: "SOVIET",
      desc: "Twin-engine air superiority fighter with exceptional agility and helmet-mounted sight.",
      img: "https://images.unsplash.com/photo-1583396618422-f2f6082abd82?w=600&q=80"
    },
    {
      id: "f10",
      name: "Chengdu J-20",
      category: "fighters",
      price: 1,
      badge: "5TH GEN",
      desc: "China's twin-engine stealth fifth-generation fighter with long-range strike capability.",
      img: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80"
    }
  ],

  cars: [
    {
      id: "c1",
      name: "BMW M3 Competition",
      category: "cars",
      price: 1,
      badge: "SPORT",
      desc: "510 hp inline-six powerhouse. Precision German engineering meets track-ready performance.",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80"
    },
    {
      id: "c2",
      name: "Ferrari SF90 Stradale",
      category: "cars",
      price: 1,
      badge: "HYBRID",
      desc: "986 hp plug-in hybrid supercar. Ferrari's most powerful road car ever built.",
      img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80"
    },
    {
      id: "c3",
      name: "Mercedes-AMG GT",
      category: "cars",
      price: 1,
      badge: "AMG",
      desc: "730 hp naturally aspirated V8. The most extreme road car Mercedes-AMG has ever built.",
      img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"
    },
    {
      id: "c4",
      name: "Aston Martin DB11",
      category: "cars",
      price: 1,
      badge: "LUXURY",
      desc: "630 hp twin-turbo V12 grand tourer. Breathtaking British elegance meets explosive performance.",
      img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80"
    },
    {
      id: "c5",
      name: "Lamborghini Huracán",
      category: "cars",
      price: 1,
      badge: "WILD",
      desc: "640 hp naturally aspirated V10 mid-engine supercar. Raw Italian aggression in every curve.",
      img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80"
    },
    {
      id: "c6",
      name: "Porsche 911 GT3 RS",
      category: "cars",
      price: 1,
      badge: "TRACK",
      desc: "518 hp flat-six naturally aspirated engine. The definitive driver's machine for the Nürburgring.",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80"
    },
    {
      id: "c7",
      name: "McLaren 720S",
      category: "cars",
      price: 1,
      badge: "BRITISH",
      desc: "710 hp twin-turbo V8 supercar with carbon chassis and active aerodynamics.",
      img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
    },
    {
      id: "c8",
      name: "Rolls-Royce Phantom",
      category: "cars",
      price: 1,
      badge: "ICONIC",
      desc: "The world's finest motor car. Hand-built with 563 hp V12 and starlight headliner.",
      img: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=600&q=80"
    },
    {
      id: "c9",
      name: "Bugatti Chiron",
      category: "cars",
      price: 1,
      badge: "HYPER",
      desc: "1500 hp quad-turbo W16. Limited to 261 mph. The pinnacle of hyper-car engineering.",
      img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80"
    },
    {
      id: "c10",
      name: "Koenigsegg Jesko",
      category: "cars",
      price: 1,
      badge: "RECORD",
      desc: "1,600 hp V8 on E85. The fastest-accelerating production car ever by Koenigsegg.",
      img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&q=80"
    }
  ],

  tanks: [
    {
      id: "t1",
      name: "M1A2 Abrams",
      category: "tanks",
      price: 1,
      badge: "US ARMY",
      desc: "Main battle tank of the US Army. 120mm smoothbore cannon, composite armor, 1500 hp turbine.",
      img: "https://images.unsplash.com/photo-1655733048-38d7b3c9a631?w=600&q=80"
    },
    {
      id: "t2",
      name: "Leopard 2A7",
      category: "tanks",
      price: 1,
      badge: "GERMAN",
      desc: "Germany's latest MBT. Rheinmetall 120mm gun, 1500 hp diesel engine, advanced fire control.",
      img: "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=600&q=80"
    },
    {
      id: "t3",
      name: "Challenger 2",
      category: "tanks",
      price: 1,
      badge: "BRITISH",
      desc: "120mm rifled gun MBT used by the British Army. Known for exceptional crew protection.",
      img: "https://images.unsplash.com/photo-1580974928064-f0aeef70895a?w=600&q=80"
    },
    {
      id: "t4",
      name: "T-90M Proryv",
      category: "tanks",
      price: 1,
      badge: "RUSSIAN",
      desc: "Russia's most advanced production MBT. Kontakt-5 ERA, active protection, 125mm gun.",
      img: "https://images.unsplash.com/photo-1562095294-2e9b689466e5?w=600&q=80"
    },
    {
      id: "t5",
      name: "Merkava Mk IV",
      category: "tanks",
      price: 1,
      badge: "ISRAEL",
      desc: "Uniquely designed Israeli MBT with front-mounted engine for crew survivability.",
      img: "https://images.unsplash.com/photo-1625565013844-3f2b07ee77c0?w=600&q=80"
    },
    {
      id: "t6",
      name: "K2 Black Panther",
      category: "tanks",
      price: 1,
      badge: "KOREA",
      desc: "South Korea's most advanced MBT with automatic loader, hunter-killer capability.",
      img: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&q=80"
    },
    {
      id: "t7",
      name: "Leclerc",
      category: "tanks",
      price: 1,
      badge: "FRENCH",
      desc: "French main battle tank with autoloader, 1500 hp diesel engine, and hunter-killer system.",
      img: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600&q=80"
    },
    {
      id: "t8",
      name: "Type 99A",
      category: "tanks",
      price: 1,
      badge: "CHINA",
      desc: "China's premier MBT with composite armor, active protection system and 125mm gun.",
      img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80"
    },
    {
      id: "t9",
      name: "Arjun MBT",
      category: "tanks",
      price: 1,
      badge: "INDIA",
      desc: "India's indigenously designed main battle tank with 120mm rifled gun and Kanchan armor.",
      img: "https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=600&q=80"
    },
    {
      id: "t10",
      name: "Tiger I",
      category: "tanks",
      price: 1,
      badge: "HISTORIC",
      desc: "The legendary WWII heavy tank. 88mm KwK 36 gun and 100mm frontal armor.",
      img: "https://images.unsplash.com/photo-1495106245177-55dc6f43e83f?w=600&q=80"
    }
  ],

  airplanes: [
    {
      id: "a1",
      name: "Boeing 747-8",
      category: "airplanes",
      price: 1,
      badge: "QUEEN",
      desc: "The iconic Queen of the Skies. 467 passengers, 13,450 km range, four engines.",
      img: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=600&q=80"
    },
    {
      id: "a2",
      name: "Airbus A380",
      category: "airplanes",
      price: 1,
      badge: "GIANT",
      desc: "World's largest passenger aircraft. Double-deck, quad-engine, seats up to 853 passengers.",
      img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80"
    },
    {
      id: "a3",
      name: "Boeing 787 Dreamliner",
      category: "airplanes",
      price: 1,
      badge: "DREAM",
      desc: "Next-gen composite widebody. 20% better fuel efficiency, larger windows, higher cabin pressure.",
      img: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&q=80"
    },
    {
      id: "a4",
      name: "Airbus A350 XWB",
      category: "airplanes",
      price: 1,
      badge: "ECO",
      desc: "70% carbon fiber airframe. Twin-engine long-haul widebody with exceptional fuel economy.",
      img: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=600&q=80"
    },
    {
      id: "a5",
      name: "Concorde",
      category: "airplanes",
      price: 1,
      badge: "SUPERSONIC",
      desc: "The legendary supersonic airliner. Mach 2.04 — London to New York in 3.5 hours.",
      img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80"
    },
    {
      id: "a6",
      name: "Boeing 737 MAX",
      category: "airplanes",
      price: 1,
      badge: "POPULAR",
      desc: "World's best-selling narrowbody airliner. LEAP-1B engines, Advanced Technology winglets.",
      img: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600&q=80"
    },
    {
      id: "a7",
      name: "Airbus A320neo",
      category: "airplanes",
      price: 1,
      badge: "FLEET",
      desc: "The world's most ordered aircraft. CFM LEAP engines deliver 20% fuel savings per seat.",
      img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80"
    },
    {
      id: "a8",
      name: "Antonov An-225 Mriya",
      category: "airplanes",
      price: 1,
      badge: "LARGEST",
      desc: "The world's heaviest aircraft ever built. Six turbofan engines, 640-tonne MTOW.",
      img: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&q=80"
    },
    {
      id: "a9",
      name: "Boeing C-17 Globemaster",
      category: "airplanes",
      price: 1,
      badge: "MILITARY",
      desc: "Strategic military airlifter. Carries 77 tons, lands on austere runways, aerial refuelable.",
      img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80"
    },
    {
      id: "a10",
      name: "Lockheed SR-71 Blackbird",
      category: "airplanes",
      price: 1,
      badge: "FASTEST",
      desc: "Fastest air-breathing manned aircraft ever built. Mach 3.3 at 85,000 ft altitude.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
    }
  ],

  robots: [
    {
      id: "r1",
      name: "Boston Dynamics Atlas",
      category: "robots",
      price: 1,
      badge: "BIPEDAL",
      desc: "World's most dynamic humanoid robot. Backflips, parkour, box jumps. Fully hydraulic-actuated.",
      img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80"
    },
    {
      id: "r2",
      name: "Boston Dynamics Spot",
      category: "robots",
      price: 1,
      badge: "QUADRUPED",
      desc: "Agile dog-like robot. Navigates complex terrain, carries 14 kg payload, battery-powered.",
      img: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600&q=80"
    },
    {
      id: "r3",
      name: "ASIMO by Honda",
      category: "robots",
      price: 1,
      badge: "HONDA",
      desc: "Honda's iconic humanoid. Walks, runs, climbs stairs, recognizes faces and voices.",
      img: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=600&q=80"
    },
    {
      id: "r4",
      name: "Tesla Optimus",
      category: "robots",
      price: 1,
      badge: "AI",
      desc: "General-purpose humanoid robot. 28 degrees of freedom, AI vision, built for manufacturing.",
      img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80"
    },
    {
      id: "r5",
      name: "Sophia (Hanson Robotics)",
      category: "robots",
      price: 1,
      badge: "SOCIAL",
      desc: "Humanoid social robot with 62 facial expressions. First robot to receive citizenship.",
      img: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80"
    },
    {
      id: "r6",
      name: "NAO Robot",
      category: "robots",
      price: 1,
      badge: "RESEARCH",
      desc: "Aldebaran's small humanoid. 25 joints, cameras, microphones. Used in education worldwide.",
      img: "https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=600&q=80"
    },
    {
      id: "r7",
      name: "ABB YuMi",
      category: "robots",
      price: 1,
      badge: "INDUSTRIAL",
      desc: "Collaborative dual-arm robot. Safe for human co-workers. High precision assembly.",
      img: "https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80"
    },
    {
      id: "r8",
      name: "Pepper (SoftBank)",
      category: "robots",
      price: 1,
      badge: "SOCIAL",
      desc: "Companion humanoid with emotional intelligence. Used in stores, hospitals and schools globally.",
      img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80"
    },
    {
      id: "r9",
      name: "Unitree H1",
      category: "robots",
      price: 1,
      badge: "AGILE",
      desc: "Full-size humanoid robot capable of running at 3.3 m/s. Lightweight carbon-fiber structure.",
      img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=600&q=80"
    },
    {
      id: "r10",
      name: "DJI RoboMaster S1",
      category: "robots",
      price: 1,
      badge: "EDU",
      desc: "Intelligent educational robot. Omnidirectional mecanum wheels, programmable with Python/Scratch.",
      img: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&q=80"
    }
  ]
};

const ALL_PRODUCTS = Object.values(PRODUCTS).flat();

// ===================== CART =====================
let cart = [];

function addToCart(id) {
  const product = ALL_PRODUCTS.find(p => p.id === id);
  if (!product) return;
  cart.push({...product});
  updateCartUI();
  showEmoji();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.length;
  document.getElementById("cartCount").textContent = count;
  const cartItemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (count === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty. Start shopping!</p>';
    totalEl.textContent = "0";
    return;
  }
  let html = "";
  cart.forEach((item, i) => {
    html += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='https://placehold.co/56x40/1a1a1a/ff3333?text=IMG'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price}.00</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
      </div>`;
  });
  cartItemsEl.innerHTML = html;
  totalEl.textContent = cart.reduce((s, p) => s + p.price, 0);
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) { alert("Your cart is empty!"); return; }
  cart = [];
  updateCartUI();
  document.getElementById("cartPanel").classList.remove("open");
  alert("✅ Order placed! Thank you for shopping at MahsaShop!");
}

// ===================== EMOJI =====================
function showEmoji() {
  const el = document.getElementById("emojiOverlay");
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1400);
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("emojiOverlay").addEventListener("click", () => {
    document.getElementById("emojiOverlay").classList.remove("show");
  });
});

// ===================== RENDER =====================
function createCard(product, delay = 0) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.animationDelay = `${delay * 0.06}s`;
  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${product.img}" alt="${product.name}" loading="lazy"
           onerror="this.onerror=null;this.src='https://placehold.co/400x250/1a1a1a/ff3333?text=${encodeURIComponent(product.name)}'" />
      <div class="card-badge">${product.badge}</div>
    </div>
    <div class="card-body">
      <div class="card-category">${product.category}</div>
      <div class="card-name">${product.name}</div>
      <div class="card-desc">${product.desc}</div>
      <div class="card-footer">
        <div class="card-price"><span>$</span>${product.price}<span>.00</span></div>
        <button class="buy-btn" onclick="addToCart('${product.id}')">BUY</button>
      </div>
    </div>`;
  return card;
}

function renderCategory(category) {
  const grid = document.getElementById(`${category}-grid`);
  if (!grid) return;
  grid.innerHTML = "";
  PRODUCTS[category].forEach((p, i) => grid.appendChild(createCard(p, i)));
}

function renderAll() {
  Object.keys(PRODUCTS).forEach(cat => renderCategory(cat));
}

// ===================== SIDEBAR =====================
function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("overlay").classList.add("active");
}
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("overlay").classList.remove("active");
}
function navigateTo(category) {
  closeSidebar();
  hideSearchResults();
  showAllSections();
  setTimeout(() => {
    const t = document.getElementById(`${category}-section`);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

// ===================== SEARCH =====================
function handleSearch() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!query) { hideSearchResults(); showAllSections(); return; }
  const results = ALL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.desc.toLowerCase().includes(query) ||
    p.badge.toLowerCase().includes(query)
  );
  const section = document.getElementById("searchResultsSection");
  const grid = document.getElementById("searchResultsGrid");
  hideAllSections();
  section.style.display = "block";
  grid.innerHTML = "";
  if (results.length === 0) {
    grid.innerHTML = `<p style="color:var(--gray);grid-column:1/-1;padding:20px 0">No results for "<strong>${query}</strong>"</p>`;
  } else {
    results.forEach((p, i) => grid.appendChild(createCard(p, i)));
  }
}
function clearSearch() {
  document.getElementById("searchInput").value = "";
  hideSearchResults();
  showAllSections();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function hideSearchResults() { document.getElementById("searchResultsSection").style.display = "none"; }
function hideAllSections() {
  ["fighters","cars","tanks","airplanes","robots"].forEach(cat => {
    const s = document.getElementById(`${cat}-section`);
    if (s) s.style.display = "none";
  });
}
function showAllSections() {
  ["fighters","cars","tanks","airplanes","robots"].forEach(cat => {
    const s = document.getElementById(`${cat}-section`);
    if (s) s.style.display = "block";
  });
}
function showHome() { clearSearch(); }
function scrollToProducts() {
  document.getElementById("fighters-section").scrollIntoView({ behavior: "smooth" });
}

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  updateCartUI();
});
