
// =====================================
// KYOTO GUIDE - Main JavaScript
// =====================================


// =====================================
// 1. Tourist Spot Data
// =====================================

const places = [
  {
    name: "Fushimi Inari Taisha",
    japanese: "伏見稲荷大社",
    category: "Shrine",
    categoryLabel: "Shrine / 神社",
    description: "Famous for its thousands of red torii gates.",
    image: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=900",
    mapQuery: "Fushimi Inari Taisha Kyoto",
    position: [34.9671, 135.7727]
  },
  {
    name: "Kiyomizu-dera",
    japanese: "清水寺",
    category: "temple",
    categoryLabel: "TEMPLE / 寺院",
    description: "A historic temple with a beautiful view of Kyoto.",
    image: "https://images.unsplash.com/photo-1637679105331-a0cea188b83e?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    mapQuery: "Kiyomizu-dera Kyoto",
    position: [34.9949, 135.7850]
  },
  {
    name: "Kinkaku-ji",
    japanese: "金閣寺",
    category: "temple",
    categoryLabel: "TEMPLE / 寺院",
    description: "The famous Golden Pavilion surrounded by nature.",
    image: "https://images.unsplash.com/photo-1610265082060-7234c9de51ab?q=80&w=1771&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    mapQuery: "Kinkakuji Kyoto",
    position: [35.0394, 135.7292]
  },
  {
    name: "Arashiyama",
    japanese: "嵐山",
    category: "Nature",
    categoryLabel: "NATURE / 自然",
    description: "Enjoy the beautiful nature and bamboo forest.",
    image: "https://images.unsplash.com/photo-1593011077265-e591e28a59c4?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    mapQuery: "Arashiyama Kyoto",
    position: [35.0094, 135.6668]
  },
  {
    name: "Kyoto Tower",
    japanese: "京都タワー",
    category: "Observation Deck",
    categoryLabel: "Observation Deck / 展望台",
    description: "Enjoy a beautiful view of Kyoto city.",
    image: "https://images.unsplash.com/photo-1543473111-c54044d0f806?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    mapQuery: "Kyoto Tower Kyoto",
    position: [34.9875, 135.7594]
  },
  {
  name: "Ginkaku-ji",
  japanese: "銀閣寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Discover the beautiful architecture and peaceful gardens of Ginkaku-ji.",
  image: "https://images.unsplash.com/photo-1705964252001-3e666eefd694?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Ginkakuji Kyoto",
  position: [35.0270, 135.7982]
  },
  {
  name: "Nijo Castle",
  japanese: "二条城",
  category: "Historic Site",
  categoryLabel: "Historic Site / 史跡",
  description: "Explore the historic residence of the Tokugawa shoguns.",
  image: "https://images.unsplash.com/photo-1730787608743-d6902d48bde8?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Nijo Castle Kyoto",
  position: [35.0142, 135.7481]
  },
  {
  name: "Yasaka Shrine",
  japanese: "八坂神社",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Visit one of Kyoto's most famous shrines in the heart of Gion.",
  image: "https://images.unsplash.com/photo-1609519478512-4bb1e6cff254?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Yasaka Shrine Kyoto",
  position: [35.0037, 135.7786]
  },
  {
  name: "Heian Jingu",
  japanese: "平安神宮",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Admire the impressive vermilion architecture and traditional Japanese gardens.",
  image: "https://images.unsplash.com/photo-1649906657068-a31f2d169f57?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Heian Jingu Kyoto",
  position: [35.0159, 135.7820]
  },
  {
  name: "Nanzen-ji",
  japanese: "南禅寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Experience a peaceful Zen temple surrounded by beautiful nature.",
  image: "https://images.unsplash.com/photo-1669954791643-bbe3824aaa5f?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Nanzenji Kyoto",
  position: [35.0117, 135.7939]
  },
  {
  name: "To-ji Temple",
  japanese: "東寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Visit a historic temple famous for its five-story pagoda.",
  image: "https://images.unsplash.com/photo-1742203752231-b117f62f4c33?q=80&w=1771&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Toji Temple Kyoto",
  position: [34.9806, 135.7478]
  },
  {
  name: "Ryoan-ji",
  japanese: "龍安寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Discover the world-famous Zen rock garden.",
  image: "",
  mapQuery: "Ryoanji Kyoto",
  position: [35.0345, 135.7183]
  },
  {
  name: "Ninna-ji",
  japanese: "仁和寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Explore a UNESCO World Heritage temple known for its beautiful architecture.",
  image: "",
  mapQuery: "Ninnaji Kyoto",
  position: [35.0312, 135.7138]
  },
  {
  name: "Daigo-ji",
  japanese: "醍醐寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Enjoy historic temple buildings and beautiful seasonal scenery.",
  image: "",
  mapQuery: "Daigoji Kyoto",
  position: [34.9515, 135.8204]
  },
  {
  name: "Shimogamo Shrine",
  japanese: "下鴨神社",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Walk through a peaceful forest and visit this ancient shrine.",
  image: "https://images.unsplash.com/photo-1719125386020-ee29688a7caa?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Shimogamo Shrine Kyoto",
  position: [35.0394, 135.7727]
  },
  {
  name: "Kamigamo Shrine",
  japanese: "上賀茂神社",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Discover one of Kyoto's oldest shrines and its beautiful grounds.",
  image: "",
  mapQuery: "Kamigamo Shrine Kyoto",
  position: [35.0594, 135.7521]
  },
  {
  name: "Kyoto Imperial Palace",
  japanese: "京都御所",
  category: "Historic Site",
  categoryLabel: "Historic Site / 史跡",
  description: "Explore the former residence of Japan's Imperial Family.",
  image: "https://images.unsplash.com/photo-1714066598304-7dcf3bd32c24?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kyoto Imperial Palace",
  position: [35.0254, 135.7621]
  },
  {
  name: "Nishiki Market",
  japanese: "錦市場",
  category: "Shopping",
  categoryLabel: "Shopping / ショッピング",
  description: "Explore a lively food market filled with traditional Kyoto specialties.",
  image: "https://images.unsplash.com/photo-1701001909948-8048598fbc92?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Nishiki Market Kyoto",
  position: [35.0050, 135.7649]
  },
  {
  name: "Gion Hanamikoji",
  japanese: "祇園 花見小路",
  category: "Historic District",
  categoryLabel: "Historic District / 歴史地区",
  description: "Walk along traditional streets filled with historic Kyoto atmosphere.",
  image: "https://images.unsplash.com/photo-1766524789838-bf6933474ec3?q=80&w=2236&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Hanamikoji Street Kyoto",
  position: [35.0037, 135.7750]
  },
  {
  name: "Kyoto Botanical Gardens",
  japanese: "京都府立植物園",
  category: "Nature",
  categoryLabel: "Nature / 自然",
  description: "Relax among beautiful flowers, trees and seasonal plants.",
  image: "https://images.unsplash.com/photo-1622818171279-fe0b6a336835?q=80&w=2098&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Kyoto Botanical Gardens",
  position: [35.0489, 135.7622]
  },
  {
  name: "Kyoto National Museum",
  japanese: "京都国立博物館",
  category: "Museum",
  categoryLabel: "Museum / 博物館",
  description: "Discover Japanese history, art and cultural treasures.",
  image: "https://images.unsplash.com/photo-1764996995017-03858d0c6819?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kyoto National Museum",
  position: [34.9904, 135.7727]
  },
  {
  name: "Kyoto Railway Museum",
  japanese: "京都鉄道博物館",
  category: "Museum",
  categoryLabel: "Museum / 博物館",
  description: "Discover the history of Japanese railways and explore historic trains.",
  image: "https://images.unsplash.com/photo-1766524789838-bf6933474ec3?q=80&w=2236&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kyoto Railway Museum",
  position: [34.9875, 135.7463]
  },
  {
  name: "Kyoto Aquarium",
  japanese: "京都水族館",
  category: "Aquarium",
  categoryLabel: "Aquarium / 水族館",
  description: "Discover fascinating marine life and enjoy interactive exhibits.",
  image: "https://plus.unsplash.com/premium_photo-1764859474674-6b2f1dcecb6e?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Kyoto Aquarium",
  position: [34.9873, 135.7490]
  },
  {
  name: "Kyoto International Manga Museum",
  japanese: "京都国際マンガミュージアム",
  category: "Museum",
  categoryLabel: "Museum / 博物館",
  description: "Explore the world of Japanese manga and its history.",
  image: "https://plus.unsplash.com/premium_photo-1661905921900-a8b49e65feeb?q=80&w=1775&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Kyoto International Manga Museum",
  position: [35.0100, 135.7590]
  },
  {
  name: "Kyoto City KYOCERA Museum of Art",
  japanese: "京都市京セラ美術館",
  category: "Museum",
  categoryLabel: "Museum / 美術館",
  description: "Enjoy Japanese and international art exhibitions in a beautiful building.",
  image: "https://images.unsplash.com/photo-1712367812981-859c6a078c05?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kyoto City KYOCERA Museum of Art",
  position: [35.0133, 135.7828]
  },
  {
  name: "Philosopher's Path",
  japanese: "哲学の道",
  category: "Nature",
  categoryLabel: "Nature / 自然",
  description: "Take a relaxing walk along a scenic canal surrounded by nature.",
  image: "https://images.unsplash.com/photo-1573045736319-913a18c8ee27?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Philosophers Path Kyoto",
  position: [35.0260, 135.7940]
  },
  {
  name: "Kyoto Gyoen National Garden",
  japanese: "京都御苑",
  category: "Garden",
  categoryLabel: "Garden / 庭園",
  description: "Enjoy a spacious green park in the center of Kyoto.",
  image: "https://images.unsplash.com/photo-1694451288643-a2c9b13c7124?q=80&w=1771&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Kyoto Gyoen National Garden",
  position: [35.0215, 135.7620]
  },
  {
  name: "Umekoji Park",
  japanese: "梅小路公園",
  category: "Park",
  categoryLabel: "Park / 公園",
  description: "Relax in a spacious urban park near Kyoto Station.",
  image: "https://images.unsplash.com/photo-1561283890-5d858c23b2ea?q=80&w=1676&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Umekoji Park Kyoto",
  position: [34.9875, 135.7443]
  },
  {
  name: "Murin-an",
  japanese: "無鄰菴",
  category: "Garden",
  categoryLabel: "Garden / 庭園",
  description: "Enjoy a traditional Japanese garden with beautiful scenery.",
  image: "https://images.unsplash.com/photo-1721475180045-5b5b2fbfb595?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Murin-an Kyoto",
  position: [35.0125, 135.7872]
  },
  {
  name: "Byodo-in",
  japanese: "平等院",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Admire the iconic Phoenix Hall and its beautiful reflection in the pond.",
  image: "https://images.unsplash.com/photo-1586168219222-218316201170?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Byodoin Uji Kyoto",
  position: [34.8893, 135.8077]
  },
  {
  name: "Ujigami Shrine",
  japanese: "宇治上神社",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Visit one of Japan's oldest surviving shrine buildings.",
  image: "https://images.unsplash.com/photo-1610333633310-dbca75f43fa9?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Ujigami Shrine Uji",
  position: [34.8928, 135.8090]
  },
  {
  name: "Kurama-dera",
  japanese: "鞍馬寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Discover a mountain temple surrounded by beautiful forests.",
  image: "https://images.unsplash.com/photo-1589870234505-7b698c8e80df?q=80&w=1769&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kurama Temple Kyoto",
  position: [35.1147, 135.7727]
  },
  {
  name: "Kifune Shrine",
  japanese: "貴船神社",
  category: "Shrine",
  categoryLabel: "Shrine / 神社",
  description: "Explore a beautiful mountain shrine famous for its lantern-lined steps.",
  image: "https://images.unsplash.com/photo-1723382056438-8fb70e917cc1?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  mapQuery: "Kifune Shrine Kyoto",
  position: [35.1218, 135.7628]
  },
  {
  name: "Otagi Nenbutsu-ji",
  japanese: "愛宕念仏寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Discover a unique temple filled with hundreds of stone Buddhist figures.",
  image: "https://images.unsplash.com/photo-1688208092010-70a8bc7f58a0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Otagi Nenbutsuji Kyoto",
  position: [35.0307, 135.6618]
  },
  {
  name: "Adashino Nenbutsu-ji",
  japanese: "化野念仏寺",
  category: "Temple",
  categoryLabel: "Temple / 寺院",
  description: "Visit a peaceful historic temple surrounded by atmospheric scenery.",
  image: "https://images.unsplash.com/photo-1759296904152-14ee3ffea98d?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  imageIsIllustrative: true ,
  mapQuery: "Adashino Nenbutsuji Kyoto",
  position: [35.0288, 135.6650]
  },

];


// =====================================
// 2. Language Translations
// =====================================

const translations = {
  en: {
    eyebrow: "WELCOME TO JAPAN",
    heroTitle: "Discover<br>the Beauty of Kyoto.",
    heroText: "Experience the history, culture and beauty of ancient Kyoto.",
    explore: "EXPLORE KYOTO →",
    sectionTitle: "Explore Kyoto",
    sectionText: "Find your favorite places in Kyoto.",
    search: "Search destinations...",
    desc: [
      "Famous for its thousands of red torii gates.",
      "A historic temple with a beautiful view of Kyoto.",
      "The famous Golden Pavilion surrounded by nature.",
      "Enjoy the beautiful nature and bamboo forest."
    ],
    map: "GET DIRECTIONS →"
  }
};


// =====================================
// 3. Change Language
// =====================================

function changeLanguage() {
  const languageSelect = document.getElementById("language");

  if (!languageSelect) return;

  const lang = languageSelect.value;
  const t = translations[lang] || translations.en;

  document.getElementById("eyebrow").textContent = t.eyebrow;
  document.getElementById("heroTitle").innerHTML = t.heroTitle;
  document.getElementById("heroText").textContent = t.heroText;
  document.getElementById("exploreButton").textContent = t.explore;
  document.getElementById("sectionTitle").textContent = t.sectionTitle;
  document.getElementById("sectionText").textContent = t.sectionText;
  document.getElementById("search").placeholder = t.search;

  places.forEach((place, index) => {
    const desc = document.getElementById("desc" + (index + 1));
    const mapLink = document.getElementById("map" + (index + 1));

    if (desc && t.desc[index]) {
      desc.textContent = t.desc[index];
    }

    if (mapLink) {
      mapLink.textContent = t.map;
    }
  });

  searchPlaces();
}


// =====================================
// 4. Generate Tourist Cards
// =====================================

const placesContainer = document.getElementById("explore");

function renderPlaces() {
  if (!placesContainer) return;

  placesContainer.innerHTML = places.map((place, index) => `
    <article
      class="place-card"
      data-name="${place.name.toLowerCase()} ${place.japanese}"
      data-category="${place.category}"
    >

<div class="card-image">
  <img
    src="${place.image}"
    alt="${place.name}"
    loading="lazy"
  >

  ${place.imageIsIllustrative ? `
    <span class="image-notice">Illustrative Image</span>
  ` : ""}
</div>

      <div class="card-content">

        <p class="category">
          ${place.categoryLabel}
        </p>

        <h3>${place.name}</h3>

        <p id="desc${index + 1}">
          ${place.description}
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}"
          target="_blank"
          rel="noopener noreferrer"
          class="map-link"
          id="map${index + 1}"
        >
          GET DIRECTIONS →
        </a>

      </div>
    </article>
  `).join("");
}


// =====================================
// 5. Search and Category Filter
// =====================================

let selectedCategory = "all";

function searchPlaces() {
  const searchInput = document.getElementById("search");

  if (!searchInput) return;

  const query = searchInput.value.toLowerCase().trim();

  document.querySelectorAll(".place-card").forEach(card => {

    const name = (card.dataset.name || "").toLowerCase();
    const title = card.querySelector("h3").textContent.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch =
      name.includes(query) || title.includes(query);

    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    card.style.display =
      matchesSearch && matchesCategory ? "" : "none";

  });
}


// =====================================
// 6. Category Menu
// =====================================

const categoryToggle = document.getElementById("categoryToggle");
const categoryMenu = document.getElementById("categoryMenu");

if (categoryToggle && categoryMenu) {

  categoryToggle.addEventListener("click", function () {
    categoryMenu.classList.toggle("open");
  });

  document.querySelectorAll(".category-button").forEach(button => {

    button.addEventListener("click", function () {

      selectedCategory = this.dataset.category;

      document.querySelectorAll(".category-button").forEach(btn => {
        btn.classList.remove("active");
      });

      this.classList.add("active");

      searchPlaces();

      categoryMenu.classList.remove("open");

    });

  });

}


// =====================================
// 7. Kyoto Interactive Map
// =====================================

let map = null;

if (window.L && document.getElementById("kyotoMap")) {

  map = L.map("kyotoMap").setView(
    [35.0116, 135.7681],
    11
  );

  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }
  ).addTo(map);


  // Generate Markers Automatically

  places.forEach(place => {

    L.marker(place.position)
      .addTo(map)
      .bindPopup(`
        <b>${place.name}</b><br>
        ${place.japanese}
      `);

  });


  // =====================================
  // 8. Current Location
  // =====================================

  let userMarker = null;

  const locationButton = L.control({
    position: "topright"
  });

  locationButton.onAdd = function () {

    const button = L.DomUtil.create(
      "button",
      "location-button"
    );

    button.innerHTML = "📍 My Location";
    button.type = "button";
    button.title = "Show my current location";

    L.DomEvent.disableClickPropagation(button);

    button.onclick = function () {

      if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
      }

      button.innerHTML = "⌛ Locating...";

      navigator.geolocation.getCurrentPosition(

        function (position) {

          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          map.setView([lat, lng], 16);

          if (userMarker) {
            map.removeLayer(userMarker);
          }

          userMarker = L.marker([lat, lng])
            .addTo(map)
            .bindPopup("📍 You are here!")
            .openPopup();

          button.innerHTML = "📍 My Location";

        },

        function (error) {

          if (error.code === 1) {
            alert("Location permission was denied. Please allow location access.");
          } else if (error.code === 2) {
            alert("Your location is currently unavailable.");
          } else {
            alert("Location request timed out. Please try again.");
          }

          button.innerHTML = "📍 My Location";

        },

        {
          enableHighAccuracy: true,
          timeout: 15000
        }

      );

    };

    return button;
  };

  locationButton.addTo(map);

}


// =====================================
// 9. Initial Setup
// =====================================

// Generate cards
renderPlaces();

// Search input
const searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", searchPlaces);
}

// Initial search
searchPlaces();
