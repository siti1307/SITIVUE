import { useEffect, useState } from 'react';

import {
  Search,
  Bell,
  ChevronRight,
  Play,
  Plus,
  Check,
  Sparkles,
  Compass,
  Clapperboard,
  Bookmark,
  Clock,
  Star,
  X,
  UserRound,
  Smile,
  Heart,
  Zap,
  Brain,
  Cloud,
  Moon,
  Download,
  Settings,
  Shuffle,
  ArrowLeft,
  Volume2,
  Maximize,
  Subtitles,
  Pause,
  MonitorPlay,
  Users,
  LogOut,
  Film,
  RefreshCw
} from 'lucide-react';

import './App.css';


/* MOVIE COLLECTION */

const movies = [
  {
    id: 1,
    title: 'Dune: Part Two',
    year: 2024,
    rating: 8.5,
    genre: 'Sci-Fi · Adventure',
    image: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
    moods: ['adventurous', 'excited', 'mindful'],
    description: 'Paul Atreides joins the Fremen on a journey across the desert planet Arrakis.'
  },
  {
    id: 2,
    title: 'Interstellar',
    year: 2014,
    rating: 8.7,
    genre: 'Sci-Fi · Drama',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    moods: ['emotional', 'mindful', 'thoughtful'],
    description: 'A group of explorers travel beyond this galaxy to discover a future for humanity.'
  },
  {
    id: 3,
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.3,
    genre: 'Drama · History',
    image: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    moods: ['thoughtful', 'mindful'],
    description: 'The story of the scientist whose work changed the world.'
  },
  {
    id: 4,
    title: 'The Batman',
    year: 2022,
    rating: 7.8,
    genre: 'Action · Crime',
    image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    moods: ['adventurous', 'excited', 'dark'],
    description: 'Batman investigates corruption and a mysterious criminal in Gotham City.'
  },
  {
    id: 5,
    title: 'Avatar: The Way of Water',
    year: 2022,
    rating: 7.5,
    genre: 'Fantasy · Adventure',
    image: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    moods: ['happy', 'adventurous', 'relaxed'],
    description: 'Explore the beautiful oceans and world of Pandora.'
  },
  {
    id: 6,
    title: 'The Creator',
    year: 2023,
    rating: 7.0,
    genre: 'Sci-Fi · Action',
    image: 'https://image.tmdb.org/t/p/w500/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg',
    moods: ['adventurous', 'thoughtful', 'excited'],
    description: 'A soldier searches for a mysterious weapon in a world shaped by artificial intelligence.'
  },
  {
    id: 7,
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Sci-Fi · Thriller',
    image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    moods: ['mindful', 'thoughtful', 'dark'],
    description: 'A skilled thief enters the dreams of others to steal secrets.'
  },
  {
    id: 8,
    title: 'Spider-Man: Across the Spider-Verse',
    year: 2023,
    rating: 8.6,
    genre: 'Animation · Action',
    image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    moods: ['happy', 'excited', 'adventurous'],
    description: 'Miles Morales travels through different dimensions.'
  },
  {
    id: 9,
    title: 'The Hunger Games: The Ballad of Songbirds & Snakes',
    year: 2023,
    rating: 6.8,
    genre: 'Adventure · Drama',
    image: 'https://image.tmdb.org/t/p/w500/lD7MUp3v7zK6Q7d1q0zW1w7X9Q.jpg',
    moods: ['dark', 'adventurous', 'thoughtful'],
    description: 'A new chapter in the world of Panem.'
  },
  {
    id: 10,
    title: 'Elemental',
    year: 2023,
    rating: 7.0,
    genre: 'Animation · Romance',
    image: 'https://image.tmdb.org/t/p/w500/4Y1WNkd88JXmGfhtWR7dmDAo1T2.jpg',
    moods: ['happy', 'relaxed', 'emotional'],
    description: 'Two very different elements discover what they have in common.'
  },
  {
    id: 11,
    title: 'The Wild Robot',
    year: 2024,
    rating: 8.2,
    genre: 'Animation · Adventure',
    image: 'https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg',
    moods: ['happy', 'emotional', 'relaxed'],
    description: 'A robot discovers life and friendship on a remote island.'
  },
  {
    id: 12,
    title: 'Godzilla Minus One',
    year: 2023,
    rating: 7.7,
    genre: 'Action · Sci-Fi',
    image: 'https://image.tmdb.org/t/p/w500/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg',
    moods: ['dark', 'excited', 'adventurous'],
    description: 'A new threat emerges in post-war Japan.'
  }
];


const moods = [
  {
    id: 'happy',
    name: 'Happy',
    description: 'Something uplifting to brighten your day.',
    icon: Smile
  },
  {
    id: 'emotional',
    name: 'Emotional',
    description: 'Stories that make you feel deeply.',
    icon: Heart
  },
  {
    id: 'adventurous',
    name: 'Adventurous',
    description: 'Escape into exciting new worlds.',
    icon: Compass
  },
  {
    id: 'thoughtful',
    name: 'Thoughtful',
    description: 'Stories that leave you thinking.',
    icon: Brain
  },
  {
    id: 'excited',
    name: 'Excited',
    description: 'Bring on the action and excitement.',
    icon: Zap
  },
  {
    id: 'dark',
    name: 'Dark & Mysterious',
    description: 'Explore mysteries and darker stories.',
    icon: Moon
  },
  {
    id: 'relaxed',
    name: 'Relaxed',
    description: 'Take a break and enjoy a beautiful story.',
    icon: Cloud
  },
  {
    id: 'mindful',
    name: 'Mind-Bending',
    description: 'Challenge your imagination.',
    icon: Sparkles
  }
];


const navigation = [
  { name: 'Home', icon: Compass },
  { name: 'Mood Finder', icon: Sparkles },
  { name: 'Watchlist', icon: Bookmark },
  { name: 'Recently Released', icon: Clock },
  { name: 'Movie Roulette', icon: Clapperboard }
];


const loadStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};


/* MOVIE CARD */

function MovieCard({ movie, watchlist, onToggle, onDetails, onPlay }) {
  const saved = watchlist.some(item => item.id === movie.id);

  return (
    <article className="movie-card">

      <div className="movie-poster">

        <img src={movie.image} alt={movie.title} />

        <div className="poster-overlay">
          <button
            className="poster-play"
            onClick={() => onPlay(movie)}
            aria-label={`Play ${movie.title}`}
          >
            <Play size={22} fill="currentColor" />
          </button>

          <button
            className="poster-details"
            onClick={() => onDetails(movie)}
          >
            Movie details
          </button>
        </div>

        <span className="movie-rating">
          <Star size={12} fill="currentColor" />
          {movie.rating}
        </span>

        <button
          className="add-watchlist"
          onClick={() => onToggle(movie)}
          aria-label="Add to watchlist"
        >
          {saved ? <Check size={17} /> : <Plus size={17} />}
        </button>

      </div>

      <div className="movie-details">
        <h3>{movie.title}</h3>
        <p>{movie.genre}</p>
        <span>{movie.year}</span>
      </div>

    </article>
  );
}


/* MAIN APPLICATION */

function App() {

  const [activePage, setActivePage] = useState('Home');

  const [watchlist, setWatchlist] = useState(
    () => loadStorage('sitivue-watchlist', [])
  );

  const [profiles, setProfiles] = useState(
    () => loadStorage('sitivue-profiles', [
      { id: 1, name: 'Main Profile', color: '#c5a56b' },
      { id: 2, name: 'Profile 2', color: '#9274c8' }
    ])
  );

  const [activeProfile, setActiveProfile] = useState(
    () => loadStorage('sitivue-active-profile', 1)
  );

  const [selectedMood, setSelectedMood] = useState('');
  const [submittedMood, setSubmittedMood] = useState('');

  const [search, setSearch] = useState('');

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [playerMovie, setPlayerMovie] = useState(null);

  const [showProfile, setShowProfile] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);

  const [rouletteMovie, setRouletteMovie] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const [surpriseLevel, setSurpriseLevel] = useState('Balanced');

  const [subtitleLanguage, setSubtitleLanguage] = useState('English');

  const [showAddProfile, setShowAddProfile] = useState(false);

  const [newProfileName, setNewProfileName] = useState('');

  const [isPlaying, setIsPlaying] = useState(false);


  useEffect(() => {
    localStorage.setItem('sitivue-watchlist', JSON.stringify(watchlist));
  }, [watchlist]);


  useEffect(() => {
    localStorage.setItem('sitivue-profiles', JSON.stringify(profiles));
  }, [profiles]);


  useEffect(() => {
    localStorage.setItem('sitivue-active-profile', JSON.stringify(activeProfile));
  }, [activeProfile]);


  const toggleWatchlist = (movie) => {
    setWatchlist(previous =>
      previous.some(item => item.id === movie.id)
        ? previous.filter(item => item.id !== movie.id)
        : [...previous, movie]
    );
  };


  const openPlayer = (movie) => {
    setPlayerMovie(movie);
    setIsPlaying(false);
  };


  const closePlayer = () => {
    setPlayerMovie(null);
    setIsPlaying(false);
  };


  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );


  const moodMovies = movies.filter(movie =>
    movie.moods.includes(submittedMood)
  );


  const currentProfile = profiles.find(
    profile => profile.id === activeProfile
  ) || profiles[0];


  const createProfile = () => {
    if (!newProfileName.trim()) return;

    const newProfile = {
      id: Date.now(),
      name: newProfileName.trim(),
      color: '#c5a56b'
    };

    setProfiles(previous => [...previous, newProfile]);
    setActiveProfile(newProfile.id);
    setNewProfileName('');
    setShowAddProfile(false);
  };


  const spinRoulette = () => {
    if (isSpinning) return;

    let pool = movies;

    if (surpriseLevel === 'Familiar') {
      pool = movies.filter(movie =>
        movie.moods.includes('adventurous') ||
        movie.moods.includes('excited')
      );
    }

    if (surpriseLevel === 'Adventurous') {
      pool = movies.filter(movie =>
        movie.moods.includes('mindful') ||
        movie.moods.includes('dark')
      );
    }

    if (pool.length === 0) return;

    const randomMovie = pool[
      Math.floor(Math.random() * pool.length)
    ];

    setRouletteMovie(null);
    setIsSpinning(true);

    setTimeout(() => {
      setRouletteMovie(randomMovie);
      setIsSpinning(false);
    }, 2200);
  };


  const openPage = (page) => {
    setActivePage(page);
    setSearch('');
    setShowProfile(false);
    setShowNotifications(false);
  };


  return (
    <div className="sitivue-app">

      <style>{`
        .roulette-stage {
          width: 100%;
          min-height: 390px;
          margin-top: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px;
          border: 1px solid rgba(197, 165, 107, 0.2);
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.025);
          box-sizing: border-box;
        }

        .roulette-settings,
        .roulette-spinning,
        .roulette-result {
          width: 100%;
          animation: rouletteAppear 0.55s ease;
        }

        .roulette-settings {
          text-align: center;
        }

        .roulette-icon {
          width: 75px;
          height: 75px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c5a56b;
          background: rgba(197, 165, 107, 0.1);
          border: 1px solid rgba(197, 165, 107, 0.3);
          border-radius: 50%;
        }

        .roulette-settings h2,
        .roulette-spinning h2 {
          margin-bottom: 10px;
        }

        .roulette-settings > p,
        .roulette-spinning p {
          color: #aaa;
          margin-bottom: 28px;
        }

        .roulette-settings h3 {
          margin-bottom: 16px;
        }

        .roulette-spinning {
          text-align: center;
          padding: 45px 15px;
        }

        .spinning-circle {
          width: 95px;
          height: 95px;
          margin: 0 auto 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c5a56b;
          border: 2px solid rgba(197, 165, 107, 0.3);
          border-top-color: #c5a56b;
          border-radius: 50%;
          animation: rouletteSpin 0.7s linear infinite;
        }

        .roulette-loading {
          width: 180px;
          height: 3px;
          margin: 25px auto 0;
          overflow: hidden;
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }

        .roulette-loading span {
          display: block;
          width: 40%;
          height: 100%;
          background: #c5a56b;
          animation: rouletteLoading 1s ease-in-out infinite;
        }

        .roulette-result {
          text-align: center;
        }

        .roulette-result > .section-kicker {
          display: block;
          margin-bottom: 25px;
        }

        .roulette-result .roulette-movie {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 35px;
          text-align: left;
          max-width: 750px;
          margin: 0 auto;
        }

        .roulette-movie img {
          width: 210px;
          max-height: 310px;
          object-fit: cover;
          border-radius: 13px;
          box-shadow: 0 12px 35px rgba(0,0,0,0.4);
        }

        .roulette-movie > div {
          flex: 1;
        }

        .roulette-movie h2 {
          margin-bottom: 15px;
          font-size: 30px;
        }

        .roulette-movie p {
          color: #aaa;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .roulette-result .try-again {
          margin-top: 30px;
        }

        .roulette-button:disabled,
        .try-again:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @keyframes rouletteSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes rouletteLoading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }

        @keyframes rouletteAppear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 650px) {
          .roulette-stage {
            padding: 22px;
          }

          .roulette-result .roulette-movie {
            flex-direction: column;
            text-align: center;
          }

          .roulette-movie img {
            width: 180px;
          }

          .roulette-movie .hero-information,
          .roulette-movie .hero-buttons {
            justify-content: center;
            flex-wrap: wrap;
          }
        }
      `}</style>

      {/* ANIMATED BACKGROUND */}

      <div className="ambient-glow glow-one"></div>
      <div className="ambient-glow glow-two"></div>
      <div className="ambient-grid"></div>

      <div className="floating-particles">
        {Array.from({ length: 25 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>


      {/* HEADER */}

      <header className="top-header">

        <button
          className="brand"
          onClick={() => openPage('Home')}
        >
          <div className="brand-symbol">S</div>
          <span>SITIVUE</span>
        </button>


        <nav className="main-navigation">

          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                onClick={() => openPage(item.name)}
              >
                <Icon size={16} />
                <span>{item.name}</span>
              </button>
            );
          })}

        </nav>


        <div className="header-actions">

          <div className="search-box">
            <Search size={17} />

            <input
              type="text"
              placeholder="Discover something..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setActivePage('Search');
              }}
            />

            {search && (
              <button onClick={() => setSearch('')}>
                <X size={15} />
              </button>
            )}
          </div>


          <div className="dropdown-container">

            <button
              className="icon-button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
            >
              <Bell size={19} />
              <span className="notification-dot"></span>
            </button>

            {showNotifications && (
              <div className="header-dropdown">
                <h3>Notifications</h3>
                <p>You're all caught up.</p>
              </div>
            )}

          </div>


          <div className="dropdown-container">

            <button
              className="profile-button"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
            >
              <UserRound size={19} />
            </button>

            {showProfile && (
              <div className="header-dropdown profile-dropdown">

                <h3>Your Profiles</h3>

                {profiles.map(profile => (
                  <button
                    className="profile-option"
                    key={profile.id}
                    onClick={() => {
                      setActiveProfile(profile.id);
                      setShowProfile(false);
                    }}
                  >
                    <span
                      className="profile-avatar"
                      style={{ background: profile.color }}
                    >
                      {profile.name.charAt(0).toUpperCase()}
                    </span>

                    {profile.name}

                    {activeProfile === profile.id && (
                      <Check size={16} />
                    )}
                  </button>
                ))}

                <button
                  className="dropdown-action"
                  onClick={() => {
                    setShowAddProfile(true);
                    setShowProfile(false);
                  }}
                >
                  <Plus size={16} /> Add Profile
                </button>

                <button
                  className="dropdown-action"
                  onClick={() => openPage('Downloads')}
                >
                  <Download size={16} /> Downloads
                </button>

                <button
                  className="dropdown-action"
                  onClick={() => openPage('Settings')}
                >
                  <Settings size={16} /> Settings
                </button>

              </div>
            )}

          </div>

        </div>

      </header>


      <main>


        {/* HOME PAGE */}

        {activePage === 'Home' && !search && (
          <>

            <section className="hero-section">

              <div className="hero-background">
                <img
                  src="https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg"
                  alt="Dune Part Two"
                />
              </div>

              <div className="hero-overlay"></div>


              <div className="hero-content">

                <div className="eyebrow">
                  <Sparkles size={15} />
                  THE CINEMATIC SPOTLIGHT
                </div>

                <p className="hero-label">FEATURED EXPERIENCE</p>

                <h1>
                  DUNE
                  <span>PART TWO</span>
                </h1>

                <div className="hero-information">
                  <span>2024</span>
                  <span>•</span>
                  <span>Sci-Fi / Adventure</span>
                  <span>•</span>

                  <span className="rating">
                    <Star size={14} fill="currentColor" />
                    8.5
                  </span>
                </div>

                <p className="hero-description">
                  Paul Atreides unites with Chani and the Fremen
                  while seeking revenge against the conspirators
                  who destroyed his family.
                </p>


                <div className="hero-buttons">

                  <button
                    className="primary-button"
                    onClick={() => setSelectedMovie(movies[0])}
                  >
                    <Play size={18} fill="currentColor" />
                    Explore Movie
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => toggleWatchlist(movies[0])}
                  >
                    <Plus size={18} />
                    My Watchlist
                  </button>

                </div>

              </div>


              <div className="hero-caption">
                NOW IN THE SPOTLIGHT
              </div>

            </section>


            {/* CONTINUE WATCHING */}

            <section className="content-section">

              <div className="section-heading">

                <div>
                  <span className="section-kicker">
                    PICK UP WHERE YOU LEFT OFF
                  </span>

                  <h2>Continue Watching</h2>
                </div>

                <button className="view-all">
                  View all <ChevronRight size={16} />
                </button>

              </div>


              <div className="continue-grid">

                {movies.slice(1, 4).map((movie, index) => (
                  <div className="continue-card" key={movie.id}>

                    <img src={movie.backdrop || movie.image} alt={movie.title} />

                    <div className="continue-overlay">

                      <button
                        className="small-play"
                        onClick={() => openPlayer(movie)}
                      >
                        <Play size={18} fill="currentColor" />
                      </button>

                      <div>
                        <h3>{movie.title}</h3>
                        <p>Continue your journey</p>
                      </div>

                    </div>

                    <div className="progress-track">
                      <div style={{ width: `${68 - index * 15}%` }}></div>
                    </div>

                  </div>
                ))}

              </div>

            </section>


            {/* TRENDING */}

            <section className="content-section">

              <div className="section-heading">

                <div>
                  <span className="section-kicker">
                    THE AUDIENCE IS WATCHING
                  </span>

                  <h2>Trending Now</h2>
                </div>

                <button className="view-all">
                  Discover more <ChevronRight size={16} />
                </button>

              </div>


              <div className="movie-grid">

                {movies.slice(0, 6).map(movie => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    watchlist={watchlist}
                    onToggle={toggleWatchlist}
                    onDetails={setSelectedMovie}
                    onPlay={openPlayer}
                  />
                ))}

              </div>

            </section>


            {/* PERSONAL COLLECTION */}

            <section className="cinematic-banner">

              <div>
                <span className="section-kicker">
                  DISCOVER SOMETHING DIFFERENT
                </span>

                <h2>Every mood has a movie.</h2>

                <p>
                  Tell SITIVUE how you're feeling and find your next
                  cinematic experience.
                </p>

                <button
                  className="primary-button"
                  onClick={() => openPage('Mood Finder')}
                >
                  Find My Movie <ChevronRight size={17} />
                </button>

              </div>

              <Sparkles size={80} className="banner-sparkle" />

            </section>

          </>
        )}



        {/* MOOD FINDER */}

        {activePage === 'Mood Finder' && (

          <section className="page-container">

            <div className="mood-intro">

              <div className="eyebrow">
                <Sparkles size={16} />
                YOUR FEELING, YOUR FILM
              </div>

              <h1>
                What's your <span>mood?</span>
              </h1>

              <p>
                Every mood deserves a story. Tell us how you're feeling
                and let SITIVUE find something worth watching.
              </p>

            </div>


            <div className="section-heading">
              <div>
                <span className="section-kicker">
                  STEP 01 — CHOOSE YOUR MOOD
                </span>

                <h2>How are you feeling today?</h2>
              </div>
            </div>


            <div className="mood-grid">

              {moods.map(mood => {
                const Icon = mood.icon;

                return (
                  <button
                    key={mood.id}
                    className={`mood-card ${selectedMood === mood.id ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedMood(mood.id);
                      setSubmittedMood('');
                    }}
                  >

                    <div className="mood-icon">
                      <Icon size={26} />
                    </div>

                    <div className="mood-text">
                      <h3>{mood.name}</h3>
                      <p>{mood.description}</p>
                    </div>

                    {selectedMood === mood.id && (
                      <Check className="mood-check" size={20} />
                    )}

                  </button>
                );
              })}

            </div>


            <div className="mood-discover">

              <button
                className="primary-button"
                disabled={!selectedMood}
                onClick={() => setSubmittedMood(selectedMood)}
              >
                <Sparkles size={17} />
                Discover My Movies
              </button>

              {!selectedMood && (
                <p>Select a mood to continue.</p>
              )}

            </div>


            {submittedMood && (

              <section id="mood-results" className="results-section">

                <div className="section-heading">

                  <div>
                    <span className="section-kicker">
                      YOUR PERSONAL COLLECTION
                    </span>

                    <h2>
                      {moods.find(mood => mood.id === submittedMood)?.name}
                      {' '}Collection
                    </h2>
                  </div>

                  <span className="collection-label">
                    {moodMovies.length} MATCHES
                  </span>

                </div>


                <div className="movie-grid">

                  {moodMovies.map(movie => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      watchlist={watchlist}
                      onToggle={toggleWatchlist}
                      onDetails={setSelectedMovie}
                      onPlay={openPlayer}
                    />
                  ))}

                </div>

              </section>

            )}

          </section>

        )}



        {/* WATCHLIST */}

        {activePage === 'Watchlist' && (

          <section className="page-container">

            <div className="page-title">
              <span className="section-kicker">YOUR PERSONAL COLLECTION</span>
              <h1>My <span>Watchlist</span></h1>
              <p>All the movies you want to experience, in one place.</p>
            </div>


            {watchlist.length > 0 ? (

              <div className="movie-grid">

                {watchlist.map(movie => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    watchlist={watchlist}
                    onToggle={toggleWatchlist}
                    onDetails={setSelectedMovie}
                    onPlay={openPlayer}
                  />
                ))}

              </div>

            ) : (

              <div className="empty-state">
                <Bookmark size={45} />
                <h2>Your watchlist is waiting.</h2>
                <p>Save movies you want to watch later.</p>

                <button
                  className="primary-button"
                  onClick={() => openPage('Home')}
                >
                  Discover Movies
                </button>
              </div>
            )}

          </section>

        )}



        {/* RECENTLY RELEASED */}

        {activePage === 'Recently Released' && (

          <section className="page-container">

            <div className="page-title">
              <span className="section-kicker">FRESH FROM THE CINEMA</span>
              <h1>Recently <span>Released</span></h1>
              <p>Discover films from recent years.</p>
            </div>


            <div className="movie-grid">

              {movies
                .filter(movie => movie.year >= 2023)
                .map(movie => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    watchlist={watchlist}
                    onToggle={toggleWatchlist}
                    onDetails={setSelectedMovie}
                    onPlay={openPlayer}
                  />
                ))}

            </div>

          </section>

        )}



        {/* MOVIE ROULETTE */}

        {activePage === 'Movie Roulette' && (

          <section className="roulette-page">

            <div className="roulette-intro">

              <div className="eyebrow">
                <Sparkles size={16} />
                EXPECT THE UNEXPECTED
              </div>

              <h1>
                Your next movie is <span>waiting.</span>
              </h1>

              <p>
                Let SITIVUE surprise you. Choose how adventurous
                you want your next movie discovery to be.
              </p>

            </div>

            <div className="roulette-stage">

              {!isSpinning && !rouletteMovie && (

                <div className="roulette-settings">

                  <div className="roulette-icon">
                    <Shuffle size={38} />
                  </div>

                  <h2>Ready for a surprise?</h2>

                  <p>Let us choose your next cinematic experience.</p>

                  <h3>Choose your surprise level</h3>

                  <div className="surprise-options">

                    {['Familiar', 'Balanced', 'Adventurous'].map(level => (

                      <button
                        key={level}
                        className={surpriseLevel === level ? 'selected' : ''}
                        onClick={() => setSurpriseLevel(level)}
                      >
                        {level}
                      </button>

                    ))}

                  </div>

                  <button
                    className="roulette-button"
                    onClick={spinRoulette}
                    disabled={isSpinning}
                  >
                    <Shuffle size={19} />
                    Spin the Roulette
                  </button>

                </div>

              )}

              {isSpinning && (

                <div className="roulette-spinning">

                  <div className="spinning-circle">
                    <Shuffle size={45} />
                  </div>

                  <h2>Finding your next movie...</h2>

                  <p>SITIVUE is preparing a surprise for you.</p>

                  <div className="roulette-loading">
                    <span></span>
                  </div>

                </div>

              )}

              {!isSpinning && rouletteMovie && (

                <div className="roulette-result">

                  <span className="section-kicker">
                    YOUR SURPRISE MOVIE
                  </span>

                  <div className="roulette-movie">

                    <img
                      src={rouletteMovie.image}
                      alt={rouletteMovie.title}
                    />

                    <div>

                      <h2>{rouletteMovie.title}</h2>

                      <p>{rouletteMovie.description}</p>

                      <div className="hero-information">

                        <span>{rouletteMovie.year}</span>

                        <span>{rouletteMovie.genre}</span>

                        <span className="rating">
                          <Star size={14} fill="currentColor" />
                          {rouletteMovie.rating}
                        </span>

                      </div>

                      <div className="hero-buttons">

                        <button
                          className="primary-button"
                          onClick={() => setSelectedMovie(rouletteMovie)}
                        >
                          Explore Movie
                        </button>

                        <button
                          className="secondary-button"
                          onClick={() => toggleWatchlist(rouletteMovie)}
                        >
                          <Plus size={17} />
                          Watchlist
                        </button>

                      </div>

                    </div>

                  </div>

                  <button
                    className="try-again"
                    onClick={spinRoulette}
                    disabled={isSpinning}
                  >
                    <RefreshCw size={16} />
                    Surprise me again
                  </button>

                </div>

              )}

            </div>

          </section>

        )}


        {/* SEARCH */}

        {activePage === 'Search' && (

          <section className="page-container">

            <div className="page-title">
              <span className="section-kicker">DISCOVER SOMETHING NEW</span>
              <h1>Search <span>Movies</span></h1>
              <p>Results for "{search}"</p>
            </div>


            {filteredMovies.length > 0 ? (

              <div className="movie-grid">

                {filteredMovies.map(movie => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    watchlist={watchlist}
                    onToggle={toggleWatchlist}
                    onDetails={setSelectedMovie}
                    onPlay={openPlayer}
                  />
                ))}

              </div>

            ) : (

              <div className="empty-state">
                <Search size={40} />
                <h2>No movies found.</h2>
                <p>Try searching for another movie.</p>
              </div>

            )}

          </section>

        )}



        {/* DOWNLOADS */}

        {activePage === 'Downloads' && (

          <section className="page-container">

            <div className="page-title">
              <span className="section-kicker">YOUR OFFLINE COLLECTION</span>
              <h1>My <span>Downloads</span></h1>
              <p>Movies made available for offline viewing.</p>
            </div>


            <div className="empty-state">
              <Download size={48} />
              <h2>Your downloads will appear here.</h2>
              <p>
                Movies downloaded through an authorised provider
                will be displayed in this section.
              </p>
            </div>

          </section>

        )}



        {/* SETTINGS */}

        {activePage === 'Settings' && (

          <section className="page-container">

            <div className="page-title">
              <span className="section-kicker">PERSONALISE YOUR EXPERIENCE</span>
              <h1>Account <span>Settings</span></h1>
            </div>


            <div className="settings-card">
              <UserRound size={25} />
              <div>
                <h3>Current Profile</h3>
                <p>{currentProfile?.name}</p>
              </div>
            </div>


            <div className="settings-card">
              <Users size={25} />
              <div>
                <h3>Manage Profiles</h3>
                <p>{profiles.length} profiles on this device.</p>
              </div>

              <button
                className="secondary-button"
                onClick={() => setShowAddProfile(true)}
              >
                <Plus size={16} /> Add Profile
              </button>

            </div>

          </section>

        )}

      </main>



      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-brand">SITIVUE</div>

        <p>SEE BEYOND THE SCREEN.</p>

        <span>© 2026 SITIVUE. ALL RIGHTS RESERVED.</span>

      </footer>



      {/* MOVIE DETAILS MODAL */}

      {selectedMovie && (

        <div
          className="modal-backdrop"
          onClick={() => setSelectedMovie(null)}
        >

          <div
            className="movie-modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
            >
              <X size={22} />
            </button>


            <img
              className="modal-poster"
              src={selectedMovie.backdrop || selectedMovie.image}
              alt={selectedMovie.title}
            />


            <div className="modal-information">

              <span className="section-kicker">MOVIE DISCOVERY</span>

              <h2>{selectedMovie.title}</h2>

              <div className="hero-information">
                <span>{selectedMovie.year}</span>
                <span>{selectedMovie.genre}</span>
                <span className="rating">
                  <Star size={14} fill="currentColor" />
                  {selectedMovie.rating}
                </span>
              </div>

              <p>{selectedMovie.description}</p>


              <div className="hero-buttons">

                <button
                  className="primary-button"
                  onClick={() => {
                    setSelectedMovie(null);
                    openPlayer(selectedMovie);
                  }}
                >
                  <Play size={17} fill="currentColor" />
                  Play
                </button>

                <button
                  className="secondary-button"
                  onClick={() => toggleWatchlist(selectedMovie)}
                >
                  <Plus size={17} />
                  Add to Watchlist
                </button>

              </div>

            </div>

          </div>

        </div>

      )}



      {/* FULL SCREEN PLAYER INTERFACE */}

      {playerMovie && (

        <div className="player-screen">

          <div className="player-topbar">

            <button onClick={closePlayer}>
              <ArrowLeft size={23} />
              Back
            </button>

            <h2>{playerMovie.title}</h2>

            <button onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            </button>

          </div>


          <div className="player-content">

            <MonitorPlay size={75} />

            <h2>{playerMovie.title}</h2>

            <p>
              Your movie player will appear here once an authorised
              streaming provider is connected.
            </p>

            <span>PLAYBACK SOURCE NOT CONNECTED</span>

          </div>


          <div className="player-controls">

            <button onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            </button>

            <span>00:00</span>

            <div className="player-progress"></div>

            <span>00:00</span>

            <Volume2 size={20} />

            <div className="subtitle-control">
              <Subtitles size={20} />

              <select
                value={subtitleLanguage}
                onChange={e => setSubtitleLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Arabic</option>
                <option>Swahili</option>
                <option>French</option>
                <option>Spanish</option>
                <option>German</option>
                <option>Portuguese</option>
                <option>Hindi</option>
                <option>Chinese</option>
                <option>Japanese</option>
                <option>Off</option>
              </select>
            </div>

            <Maximize size={20} />

          </div>

        </div>

      )}



      {/* ADD PROFILE MODAL */}

      {showAddProfile && (

        <div
          className="modal-backdrop"
          onClick={() => setShowAddProfile(false)}
        >

          <div
            className="profile-modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setShowAddProfile(false)}
            >
              <X size={21} />
            </button>

            <Users size={38} />

            <h2>Create a Profile</h2>

            <p>Give this profile its own name.</p>

            <input
              type="text"
              placeholder="Enter profile name"
              value={newProfileName}
              onChange={e => setNewProfileName(e.target.value)}
              maxLength={25}
            />

            <button
              className="primary-button"
              onClick={createProfile}
            >
              Create Profile
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;