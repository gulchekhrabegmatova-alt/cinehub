// 0. Tungi va Kunduzgi rejim (barcha sahifalarda ishlaydi va saqlanadi)
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('cinehub-theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggle) themeToggle.textContent = '🌙';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('cinehub-theme', isLight ? 'light' : 'dark');
  });
}

// Umumiy filmlar bazasi (index.html va batavsil.html uchun)
const movies = [
  { id: 1, title: 'Interstellar', genre: 'fantastika', year: 2014, rating: '8.7', icon: '🚀', desc: "Insoniyatni qutqarish uchun boshqa galaktikaga sayohat." },
  { id: 2, title: 'John Wick 4', genre: 'jangari', year: 2023, rating: '7.8', icon: '🔫', desc: "Ozodlik uchun shafqatsiz kurash va yuqori tezlikdagi janglar." },
  { id: 3, title: 'Oppenheimer', genre: 'drama', year: 2023, rating: '8.4', icon: '⚛️', desc: "Dunyo tarixini o'zgartirgan olim hayoti va ichki kurashlari." },
  { id: 4, title: 'Dune: 2-qism', genre: 'fantastika', year: 2024, rating: '8.6', icon: '🏜️', desc: "Cho'l sayyorasi Arrakisdagi buyuk jang va taqdir sinovlari." },
  { id: 5, title: 'Gladiator', genre: 'jangari', year: 2000, rating: '8.5', icon: '⚔️', desc: "Xiyonatga uchragan Rim sarkardasining qasos yo'li." },
  { id: 6, title: 'The Green Mile', genre: 'drama', year: 1999, rating: '8.6', icon: '✨', desc: "G'ayritabiiy qobiliyatga ega mahbus va nazoratchi hikoyasi." },
  { id: 7, title: 'Inception', genre: 'fantastika', year: 2010, rating: '8.8', icon: '🌀', desc: "Tushlar ichiga kirib, sirli g'oyalarni o'g'irlash va joylashtirish." },
  { id: 8, title: 'Mad Max: Fury Road', genre: 'jangari', year: 2015, rating: '8.1', icon: '🏎️', desc: "Post-apokaliptik cho'lda tinimsiz ta'qib va omon qolish kurashi." },
  { id: 9, title: 'The Shawshank Redemption', genre: 'drama', year: 1994, rating: '9.3', icon: '🏛️', desc: "Adolatsiz qamalgan bankirning umid va ozodlik sari yo'li." },
  { id: 10, title: 'Avatar: The Way of Water', genre: 'sarguzasht', year: 2022, rating: '7.6', icon: '🌊', desc: "Pandora sayyorasining tubsiz okeanlari va Salli oilasi sarguzashti." },
  { id: 11, title: 'The Hangover', genre: 'komediya', year: 2009, rating: '7.7', icon: '🎉', desc: "Las-Vegasdagi shovqinli kechadan keyin yo'qolgan kuyovni izlash." },
  { id: 12, title: 'Spider-Man: Across the Spider-Verse', genre: 'sarguzasht', year: 2023, rating: '8.6', icon: '🕷️', desc: "Parallel olamlar bo'ylab o'rgimchak-odamlarning koinot miqyosidagi sayohati." }
];

// 1. Mobil menyu (barcha sahifalarda ishlaydi)
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.textContent = navLinks.classList.contains('open') ? 'Yopish' : 'Menu';
  });
}

// 2. Asosiy sahifa: Filmlar katalogi, qidiruv, filtrlash va IMDb reyting bo'yicha saralash
const moviesGrid = document.getElementById('moviesGrid');

if (moviesGrid) {
  let favorites = [];
  let currentGenre = 'all';
  let isSortedByRating = false;

  const searchInput = document.getElementById('searchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const favCount = document.getElementById('favCount');
  const sortRatingBtn = document.getElementById('sortRatingBtn');

  function renderMovies() {
    const query = searchInput.value.toLowerCase();
    moviesGrid.innerHTML = '';

    let filtered = movies.filter(movie => {
      const matchGenre = currentGenre === 'all' || movie.genre === currentGenre;
      const matchSearch = movie.title.toLowerCase().includes(query);
      return matchGenre && matchSearch;
    });

    if (isSortedByRating) {
      filtered = [...filtered].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }

    if (filtered.length === 0) {
      moviesGrid.innerHTML = '<p style="color:var(--muted);">Hech qanday film topilmadi.</p>';
      return;
    }

    filtered.forEach(movie => {
      const isLiked = favorites.includes(movie.id);
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.innerHTML = `
        <div class="movie-poster">${movie.icon}</div>
        <div class="movie-body">
          <div class="movie-meta">
            <span>${movie.genre} • ${movie.year}</span>
            <span>⭐ ${movie.rating}</span>
          </div>
          <h3>${movie.title}</h3>
          <p>${movie.desc}</p>
          <div class="movie-actions">
            <a href="batavsil.html?movie=${encodeURIComponent(movie.title)}" class="btn-detail">Batafsil</a>
            <button class="btn-fav ${isLiked ? 'liked' : ''}" onclick="toggleFav(${movie.id})">
              ${isLiked ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      `;
      moviesGrid.appendChild(card);
    });
  }

  if (sortRatingBtn) {
    sortRatingBtn.addEventListener('click', () => {
      isSortedByRating = !isSortedByRating;
      sortRatingBtn.classList.toggle('active', isSortedByRating);
      sortRatingBtn.textContent = isSortedByRating ? '⭐ Top reyting ✓' : '⭐ Top reyting';
      renderMovies();
    });
  }

  window.toggleFav = function(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter(item => item !== id);
    } else {
      favorites.push(id);
    }
    favCount.textContent = favorites.length;
    renderMovies();
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentGenre = btn.dataset.genre;
      renderMovies();
    });
  });

  searchInput.addEventListener('input', renderMovies);
  renderMovies();
}

// 3. Batafsil sahifasi: Tanlangan film ma'lumotlarini chiqarish
const detailContainer = document.getElementById('detailContainer');

if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const movieTitle = params.get('movie');
  const selectedMovie = movies.find(m => m.title === movieTitle) || movies[0];

  document.getElementById('detailIcon').textContent = selectedMovie.icon;
  document.getElementById('detailTitle').textContent = selectedMovie.title;
  document.getElementById('detailSubtitle').textContent = `${selectedMovie.genre.toUpperCase()} • ${selectedMovie.year} • ⭐ ${selectedMovie.rating} / 10`;
  document.getElementById('detailDesc').textContent = selectedMovie.desc;
  document.getElementById('detailGenre').textContent = selectedMovie.genre;
  document.getElementById('detailYear').textContent = selectedMovie.year;
  document.getElementById('detailRating').textContent = selectedMovie.rating;
}

// 4. Aloqa formasi: Ism, Familiya va Pochta kiritilganda o'sha pochtaga xabar yuborish
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const formStatus = document.getElementById('formStatus');
  const sendBtn = document.getElementById('sendBtn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const targetEmail = document.getElementById('userEmail').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    if (!targetEmail.includes('@') || !targetEmail.includes('.')) {
      formStatus.style.color = '#ef4444';
      formStatus.textContent = '❌ Iltimos, to‘g‘ri pochta manzilini kiriting!';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Yuborilmoqda...';

    const subject = encodeURIComponent(`Salom, ${firstName} ${lastName}! CineHub'dan xabar`);
    const body = encodeURIComponent(
      `Hurmatli ${firstName} ${lastName},\n\n` +
      `${message}\n\n` +
      `Hurmat bilan, CineHub jamoasi.`
    );

    setTimeout(() => {
      formStatus.style.color = '#22c55e';
      formStatus.innerHTML = `
        ✅ <strong>${firstName} ${lastName}</strong> (${targetEmail}) pochtasiga xabar yuborish oynasi ochildi!
      `;

      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

      contactForm.reset();
      sendBtn.disabled = false;
      sendBtn.textContent = '📩 Pochtaga xabar yuborish';
    }, 500);
  });
}