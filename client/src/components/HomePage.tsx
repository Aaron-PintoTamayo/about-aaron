import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'limited' | 'error';

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: '',
  sent: "Sent. I'll write back.",
  limited: 'Too many messages. Try again in a bit.',
  error: "That didn't send. Try again.",
};

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, subject: 'Message from portfolio' }),
      });
      if (res.ok) {
        form.reset();
        setStatus('sent');
      } else {
        setStatus(res.status === 429 ? 'limited' : 'error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" maxLength={100} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />

      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows={4} maxLength={5000} required />

      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send'}
      </button>
      <p role="status">{STATUS_TEXT[status]}</p>
    </form>
  );
}

export default function HomePage() {
  return (
    <main>
      <img src="/me_pixel_800x800.png" alt="" width={80} height={80} />
      <h1>Aaron Pinto</h1>
      <p>
        I'm building <a href="https://persto.dev">Persto</a>. It lets you make your own AI model
        from the files you already have, no code.
      </p>

      <h2>Work</h2>
      <dl>
        <dt>Now</dt>
        <dd>Building Persto</dd>
        <dt>Age 20</dt>
        <dd>AI engineer at Leidos</dd>
        <dt>Age 18</dt>
        <dd>AWS, straight out of high school</dd>
      </dl>

      <h2>Also</h2>
      <p>
        Won a hackathon with ROTTED, a semantic search engine I wrote in Rust and Python.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="https://github.com/Aaron-PintoTamayo">GitHub</a>
      </p>
      <details>
        <summary>Send me a message</summary>
        <ContactForm />
      </details>
    </main>
  );
}
