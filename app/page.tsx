'use client';

import { useState } from 'react';

const PASSWORD = 'awayjelek';
const petals = Array.from({ length: 22 }, (_, i) => i);

export default function Home() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === PASSWORD) {
      setError(false);
      setUnlocked(true);
    } else {
      setError(true);
    }
  }

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="petal-field" aria-hidden="true">
        {petals.map((petal) => (
          <span
            className="petal"
            key={petal}
            style={{
              left: `${(petal * 43) % 100}%`,
              animationDelay: `${(petal % 11) * -2.1}s`,
              animationDuration: `${17 + (petal % 7) * 2.4}s`,
              opacity: 0.22 + (petal % 4) * 0.07,
            }}
          />
        ))}
      </div>

      {!unlocked ? (
        <section className="gate">
          <p className="overline">something</p>
          <div className="small-rule" />
          <p className="gate-intro">there is something i wanted to say</p>
          <h1>dear, ayen.</h1>
          <p className="gate-copy">tolong dibuka ya?</p>
          <form className="password-form" onSubmit={unlock}>
            <label htmlFor="password" className="sr-only">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="masukkan password"
              autoComplete="off"
            />
            <button type="submit">buka surat <span aria-hidden="true">↗</span></button>
          </form>
          {error && <p className="error">password-nya belum tepat. coba sekali lagi.</p>}
          <p className="gate-foot">take your time.</p>
        </section>
      ) : (
        <section className="letter-view">
          <header className="letter-header">
            <span>personal letter buat kmu</span>
            <span>24 · 12 · 26</span>
          </header>
          <article className="letter-paper">
            <div className="paper-top">
              <span className="paper-label">a letter, honestly</span>
              <span className="paper-mark" aria-hidden="true">✳</span>
            </div>
            <h1>dear, ayen</h1>
            <div className="letter-copy">
              <p>aku gatau mau bilang apa disini hehe, aku mau minta maaf mungkin karena aku hubungan kita terasa aneh sampe akhirnya kita udah ga sama sama lagi, aku minta maaff bangettt kalo ayen ngerasa bosenn sama akuu, sejujurnya aku masih sayang sama ayen, tapi mau gimana lagi mungkin yang jahat bukan kita, tapi takdir, kalo ada keajaiban kita bisa bersama lagi, mungkin itu adalah hal spesial yang ada di hidup aku, sekian makasih yaaa udahh hadir di hidup aku untuk kedua kalinyaaaa</p>
              <p className="english-line">i will always love you, how i do ...</p>
            </div>
            <div className="signature">
              <span>— kalobisapanggilawayhehe</span>
            </div>
            <div className="paper-bottom">
              <span>no pressure. just something i wanted you to know.</span>
              <span>01 / 01</span>
            </div>
          </article>
          <p className="closing-note">thank you for taking the time to read this.</p>
        </section>
      )}
    </main>
  );
}
