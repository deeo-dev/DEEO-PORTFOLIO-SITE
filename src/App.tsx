import { useState } from 'react';
import './App.css';

type Status = 'idle' | 'sending' | 'ok' | 'error';

function App() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus('sending');
    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          message: data.get('message'),
        }),
      });
      if (!res.ok) throw new Error();
      setStatus('ok');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="PRINCIPAL">
      <div className="card1">
        <header className="intro">
          <h1>DEEO</h1>
          <p>Um desenvolvedor desktop, mobile e web.</p>
        </header>

        <div className="ferramentas">
          <span>Ferramentas e Linguagens:</span>
          <ul>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
              </svg>
              <span>React</span>
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13.5 2.5 5 13.5h5.5L10 21.5l8.5-11h-5.5l.5-8z" />
              </svg>
              <span>Vite</span>
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5z" />
                <path d="M9 15v-4.5a1.5 1.5 0 0 1 3 0V15m0-2.5a1.5 1.5 0 0 1 3 0V15" />
              </svg>
              <span>Node.js</span>
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M6.8 9.5h4.4M9 9.5V17" />
                <path d="M17.3 10.6c-.4-.6-1-.9-1.8-.9-.9 0-1.6.5-1.6 1.2 0 1.5 3.3.8 3.3 2.5 0 .8-.7 1.4-1.8 1.4-.8 0-1.5-.3-1.9-.9" />
              </svg>
              <span>TypeScript</span>
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2.5 20.5 7.5v9L12 21.5 3.5 16.5v-9L12 2.5z" />
                <path d="M15.2 9.8a4.2 4.2 0 1 0 0 4.4" />
              </svg>
              <span>Linguagem C</span>
            </li>
          </ul>
        </div>

        <p className="sobre">
          Esta página foi feita usando React, Vite e TypeScript. Ainda em
          constante desenvolvimento!
        </p>

        <div className="contato">
          <h2>Contate-me</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Seu Nome"
              aria-label="Seu Nome"
              autoComplete="name"
              required
            />
            <textarea
              name="message"
              placeholder="Feedback"
              aria-label="Feedback"
              required
            />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando...' : 'Enviar'}
            </button>
            {status === 'ok' && <p className="status">Feedback enviado. Valeu!</p>}
            {status === 'error' && (
              <p className="status">Não foi possível enviar. Tente novamente.</p>
            )}
          </form>
        </div>

        <a
          href="https://github.com/deeo-dev/DEEO-SITE/"
          className="link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Código fonte do portfólio</span>
          <svg
            width="32"
            height="32"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </a>
      </div>

      <footer>{new Date().getFullYear()} DEEO</footer>
    </section>
  );
}

export default App;