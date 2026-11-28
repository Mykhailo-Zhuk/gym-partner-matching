'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { CONVERSATIONS, type ChatMessage } from '@/lib/mock';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function ChatWindow() {
  const params = useParams<{ id: string }>();
  const conv = CONVERSATIONS.find((c) => c.id === params?.id);

  const [messages, setMessages] = useState<ChatMessage[]>(conv ? conv.messages : []);
  const [text, setText] = useState('');

  if (!conv) {
    return (
      <main id="top" className="app-shell">
        <div className="wrap app-wrap app-wrap--narrow">
          <div className="app-header">
            <div className="app-header__copy">
              <h1>Бесіду не знайдено</h1>
              <p>Перевірте адресу або оберіть активний діалог зі списку.</p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/chat" className="btn btn--secondary">
              До списку чатів
            </Link>
          </div>
        </div>
      </main>
    );
  }

  function send() {
    const body = text.trim();
    if (!body) return;
    setMessages((m) => [...m, { id: 'local-' + Date.now(), fromMe: true, body, at: 'тепер' }]);
    setText('');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{conv.partnerName}</h1>
            <p>Прямий чат для узгодження тренувань і робочих підходів.</p>
          </div>
          <Link href="/chat" className="btn btn--secondary">
            Усі чати
          </Link>
        </div>

        <div className="app-chat">
          <div className="app-chat__head">
            <span className="app-monogram app-monogram--accent" aria-hidden="true">
              {initialsOf(conv.partnerName)}
            </span>
            <div>
              <div className="app-partner__name">{conv.partnerName}</div>
              <div className="app-partner__sub">Активна пара</div>
            </div>
          </div>

          <div className="app-chat__messages">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`app-bubble ${m.fromMe ? 'app-bubble--me' : 'app-bubble--them'}`}
              >
                <div>{m.body}</div>
                <div className="app-bubble__time">{m.at}</div>
              </div>
            ))}
          </div>

          <div className="app-chat__composer">
            <label htmlFor="chat-input" className="sr-only">
              Повідомлення
            </label>
            <input
              id="chat-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Напишіть повідомлення…"
            />
            <button
              type="button"
              className="btn btn--primary"
              onClick={send}
              disabled={!text.trim()}
            >
              Надіслати
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
