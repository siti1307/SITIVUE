import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import MoviePlatform from './MoviePlatform';
import {
  Play,
  ArrowRight,
  ArrowLeft,
  Film,
  Sparkles,
  Eye,
  EyeOff,
  LoaderCircle
} from 'lucide-react';

const styles = `
* {
  box-sizing: border-box;
}

.auth-app {
  min-height: 100vh;
  background: #080808;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  position: relative;
  overflow: hidden;
}

.auth-background {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(0,0,0,.96), rgba(0,0,0,.72), rgba(0,0,0,.35)),
    linear-gradient(0deg, #080808, transparent 70%),
    url('https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg');
  background-size: cover;
  background-position: center;
  filter: saturate(.65);
  transform: scale(1.04);
}

.auth-glow {
  position: fixed;
  width: 450px;
  height: 450px;
  background: rgba(197,165,107,.08);
  filter: blur(120px);
  border-radius: 50%;
  right: -100px;
  bottom: -100px;
  pointer-events: none;
}

.auth-nav {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 7%;
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: Cinzel, serif;
  font-size: 23px;
  letter-spacing: 4px;
  color: #fff;
}

.auth-brand-symbol {
  width: 39px;
  height: 39px;
  border: 1px solid #c5a56b;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c5a56b;
  font-size: 23px;
}

.auth-nav-button {
  background: transparent;
  border: 1px solid rgba(197,165,107,.6);
  color: #c5a56b;
  padding: 11px 23px;
  border-radius: 3px;
  cursor: pointer;
  letter-spacing: 1px;
  font-size: 11px;
  font-weight: 700;
}

.auth-nav-button:hover {
  background: #c5a56b;
  color: #080808;
}

.auth-content {
  min-height: calc(100vh - 100px);
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: 50px 9%;
}

.auth-hero {
  max-width: 650px;
  animation: authAppear .8s ease;
}

.auth-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #c5a56b;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 25px;
}

.auth-hero h1 {
  font-family: Cinzel, serif;
  font-size: clamp(45px, 7vw, 82px);
  font-weight: 400;
  line-height: 1.12;
  margin: 0 0 25px;
  letter-spacing: 2px;
}

.auth-hero h1 span {
  display: block;
  color: #c5a56b;
}

.auth-hero p {
  color: #c0c0c0;
  font-size: 15px;
  line-height: 1.9;
  max-width: 460px;
  margin-bottom: 35px;
}

.auth-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 27px;
  background: #c5a56b;
  color: #080808;
  border: none;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  cursor: pointer;
  transition: .25s;
}

.auth-primary:hover {
  background: #e1c58e;
  transform: translateY(-2px);
}

.auth-secondary {
  background: transparent;
  border: 1px solid rgba(255,255,255,.35);
  color: #fff;
  padding: 16px 27px;
  margin-left: 13px;
  border-radius: 3px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
}

.auth-secondary:hover {
  border-color: #c5a56b;
  color: #c5a56b;
}

.auth-card {
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
  padding: 42px;
  background: rgba(10,10,10,.86);
  border: 1px solid rgba(197,165,107,.25);
  backdrop-filter: blur(18px);
  border-radius: 7px;
  animation: authAppear .5s ease;
}

.auth-card-top {
  text-align: center;
  margin-bottom: 30px;
}

.auth-card-icon {
  width: 55px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: #c5a56b;
  border: 1px solid rgba(197,165,107,.4);
  border-radius: 50%;
}

.auth-card h2 {
  font-family: Cinzel, serif;
  font-weight: 400;
  font-size: 27px;
  margin: 0 0 10px;
}

.auth-card-top p {
  color: #999;
  font-size: 13px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.auth-field label {
  display: block;
  color: #c5a56b;
  font-size: 11px;
  letter-spacing: 1px;
  margin-bottom: 9px;
}

.auth-input-wrap {
  display: flex;
  align-items: center;
  border: 1px solid rgba(255,255,255,.16);
  background: rgba(255,255,255,.04);
  padding: 0 13px;
  border-radius: 3px;
  color: #999;
}

.auth-input-wrap:focus-within {
  border-color: #c5a56b;
}

.auth-input-wrap input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  padding: 14px 11px;
  font-size: 13px;
}

.auth-input-wrap input::placeholder {
  color: #777;
}

.auth-password-toggle {
  background: transparent;
  border: none;
  color: #999;
  cursor: pointer;
  display: flex;
}

.auth-submit {
  width: 100%;
  margin-top: 8px;
}

.auth-submit:disabled {
  opacity: .6;
  cursor: wait;
}

.auth-switch {
  text-align: center;
  color: #999;
  font-size: 13px;
  margin-top: 24px;
}

.auth-switch button {
  background: transparent;
  border: none;
  color: #c5a56b;
  cursor: pointer;
  font-weight: 700;
  margin-left: 5px;
}

.auth-back {
  background: transparent;
  border: none;
  color: #aaa;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  margin-bottom: 25px;
  font-size: 12px;
}

.auth-back:hover {
  color: #c5a56b;
}

.auth-message {
  padding: 12px;
  font-size: 12px;
  line-height: 1.6;
  border-radius: 3px;
  margin-bottom: 15px;
}

.auth-error {
  background: rgba(180,50,50,.12);
  border: 1px solid rgba(220,80,80,.35);
  color: #ff9999;
}

.auth-success {
  background: rgba(70,150,100,.12);
  border: 1px solid rgba(70,150,100,.35);
  color: #9be0ae;
}

.auth-footer {
  position: relative;
  z-index: 1;
  text-align: center;
  color: #777;
  font-size: 10px;
  letter-spacing: 2px;
  padding: 20px;
}

.auth-loading {
  min-height: 100vh;
  background: #080808;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c5a56b;
  gap: 18px;
  font-family: Cinzel, serif;
  letter-spacing: 4px;
}

.auth-logout {
  position: fixed;
  z-index: 9999;
  bottom: 25px;
  right: 30px;
  top: auto;
  padding: 12px 22px;
  background: rgba(8, 8, 8, 0.95);
  border: 1px solid rgba(197, 165, 107, 0.65);
  color: #c5a56b;
  border-radius: 4px;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

@keyframes authAppear {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media(max-width: 600px) {
  .auth-nav {
    padding: 20px;
  }

  .auth-content {
    padding: 30px 20px;
  }

  .auth-card {
    padding: 28px 20px;
  }

  .auth-secondary {
    margin: 12px 0 0;
  }

  .auth-hero h1 {
    font-size: 48px;
  }
}
`;

function App() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [page, setPage] = useState('welcome');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        setMessage(error.message);
        setMessageType('error');
      }

      setSession(data?.session || null);
      setCheckingSession(false);
    };

    checkSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const showPage = (nextPage) => {
    setMessage('');
    setMessageType('');
    setPassword('');
    setPage(nextPage);
  };

  const signUp = async (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      setMessage('Please fill in all the fields.');
      setMessageType('error');
      return;
    }

    if (password.length < 6) {
      setMessage('Your password must have at least 6 characters.');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('');

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: name.trim()
        }
      }
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      setMessageType('error');
      return;
    }

    if (data.session) {
      setSession(data.session);
    } else {
      setMessage('Account created! Please check your email for a verification link, then log in.');
      setMessageType('success');
      setPage('login');
    }
  };

  const signIn = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      setMessageType('error');
      return;
    }

    setSession(data.session);
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      setMessageType('error');
      return;
    }

    setSession(null);
    setPassword('');
    setPage('welcome');
  };

  if (checkingSession) {
    return (
      <>
        <style>{styles}</style>
        <div className="auth-loading">
          <Film size={42} />
          <div>SITIVUE</div>
          <LoaderCircle className="animate-spin" size={22} />
        </div>
      </>
    );
  }

  if (session) {
    return (
      <>
        <button className="auth-logout" onClick={signOut}>
          Sign Out
        </button>
        <MoviePlatform />
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="auth-app">
        <div className="auth-background"></div>
        <div className="auth-glow"></div>

        <header className="auth-nav">
          <div
            className="auth-brand"
            onClick={() => showPage('welcome')}
            style={{ cursor: 'pointer' }}
          >
            <div className="auth-brand-symbol">S</div>
            SITIVUE
          </div>

          {page === 'welcome' ? (
            <button
              className="auth-nav-button"
              onClick={() => showPage('login')}
            >
              LOG IN
            </button>
          ) : (
            <button
              className="auth-nav-button"
              onClick={() => showPage('welcome')}
            >
              HOME
            </button>
          )}
        </header>

        <main className="auth-content">

          {page === 'welcome' && (
            <section className="auth-hero">
              <div className="auth-kicker">
                <Sparkles size={16} />
                A DIFFERENT WAY TO EXPERIENCE CINEMA
              </div>

              <h1>
                SEE BEYOND
                <span>THE SCREEN.</span>
              </h1>

              <p>
                Discover stories that move you. Explore films,
                find movies that match your mood and build your
                own cinematic collection with SITIVUE.
              </p>

              <button
                className="auth-primary"
                onClick={() => showPage('signup')}
              >
                GET STARTED
                <ArrowRight size={18} />
              </button>

              <button
                className="auth-secondary"
                onClick={() => showPage('login')}
              >
                LOG IN
              </button>
            </section>
          )}

          {page === 'signup' && (
            <section className="auth-card">
              <button
                className="auth-back"
                onClick={() => showPage('welcome')}
              >
                <ArrowLeft size={16} />
                BACK
              </button>

              <div className="auth-card-top">
                <div className="auth-card-icon">
                  <Film size={25} />
                </div>

                <h2>Create Your Account</h2>
                <p>Start your cinematic journey with SITIVUE.</p>
              </div>

              {message && (
                <div className={`auth-message auth-${messageType}`}>
                  {message}
                </div>
              )}

              <form className="auth-form" onSubmit={signUp}>
                <div className="auth-field">
                  <label>FULL NAME</label>
                  <div className="auth-input-wrap">
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>EMAIL ADDRESS</label>
                  <div className="auth-input-wrap">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>PASSWORD</label>
                  <div className="auth-input-wrap">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />

                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  className="auth-primary auth-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                  {loading ? (
                    <LoaderCircle size={17} />
                  ) : (
                    <ArrowRight size={17} />
                  )}
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?
                <button onClick={() => showPage('login')}>
                  Log in
                </button>
              </div>
            </section>
          )}

          {page === 'login' && (
            <section className="auth-card">
              <button
                className="auth-back"
                onClick={() => showPage('welcome')}
              >
                <ArrowLeft size={16} />
                BACK
              </button>

              <div className="auth-card-top">
                <div className="auth-card-icon">
                  <Play size={25} />
                </div>

                <h2>Welcome Back</h2>
                <p>Log in to continue your cinematic journey.</p>
              </div>

              {message && (
                <div className={`auth-message auth-${messageType}`}>
                  {message}
                </div>
              )}

              <form className="auth-form" onSubmit={signIn}>
                <div className="auth-field">
                  <label>EMAIL ADDRESS</label>
                  <div className="auth-input-wrap">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>PASSWORD</label>
                  <div className="auth-input-wrap">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                    />

                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  className="auth-primary auth-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'LOGGING IN...' : 'LOG IN'}
                  {loading ? (
                    <LoaderCircle size={17} />
                  ) : (
                    <ArrowRight size={17} />
                  )}
                </button>
              </form>

              <div className="auth-switch">
                Don't have an account?
                <button onClick={() => showPage('signup')}>
                  Sign up
                </button>
              </div>
            </section>
          )}

        </main>

        <footer className="auth-footer">
          © 2026 SITIVUE. SEE BEYOND THE SCREEN.
        </footer>
      </div>
    </>
  );
}

export default App;