'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { CONVERSATIONS, getGymName, type ChatMessage } from '@/lib/mock';
import { IconMessage, IconSend } from '@/components/Icons';

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function ChatWindow() {
  const { locale } = useI18n();
  const isUk = locale === 'uk';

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
              <h1>{isUk ? 'Бесіду не знайдено' : 'Conversation not found'}</h1>
              <p>
                {isUk
                  ? 'Перевірте адресу або оберіть активний діалог зі списку.'
                  : 'Check the URL or select an active conversation from the list.'}
              </p>
            </div>
          </div>
          <div className="btn-row">
            <Link href="/chat" className="btn btn--secondary">
              {isUk ? 'До списку чатів' : 'Back to chats'}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const partnerName = isUk ? conv.partnerName : conv.partnerNameEn;
  const gymName = getGymName(conv.gymId, locale);

  function send() {
    const body = text.trim();
    if (!body) return;
    setMessages((m) => [
      ...m,
      {
        id: 'local-' + Date.now(),
        fromMe: true,
        body,
        bodyEn: body,
        at: 'тепер',
        atEn: 'now',
      },
    ]);
    setText('');
  }

  return (
    <main id="top" className="app-shell">
      <div className="wrap app-wrap app-wrap--narrow">
        <div className="app-header">
          <div className="app-header__copy">
            <h1>{partnerName}</h1>
            <p>
              {isUk
                ? 'Прямий чат для узгодження тренувань і робочих підходів.'
                : 'Direct chat to coordinate sessions and working sets.'}
            </p>
          </div>
          <Link href="/chat" className="btn btn--secondary">
            <IconMessage size={16} />
            {isUk ? 'Усі чати' : 'All chats'}
          </Link>
        </div>

        <div className="app-chat">
          <div className="app-chat__head">
            <span className="app-monogram app-monogram--accent" aria-hidden="true">
              {initialsOf(partnerName)}
            </span>
            <div>
              <div className="app-partner__name">{partnerName}</div>
              <div className="app-partner__sub">
                {isUk ? `Активна пара · ${gymName}` : `Active pair · ${gymName}`}
              </div>
            </div>
          </div>

          <div className="app-chat__messages">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`app-bubble ${m.fromMe ? 'app-bubble--me' : 'app-bubble--them'}`}
              >
                <div>{isUk ? m.body : m.bodyEn}</div>
                <div className="app-bubble__time">{isUk ? m.at : m.atEn}</div>
              </div>
            ))}
          </div>

          <div className="app-chat__composer">
            <label htmlFor="chat-input" className="sr-only">
              {isUk ? 'Повідомлення' : 'Message'}
            </label>
            <input
              id="chat-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder={isUk ? 'Напишіть повідомлення…' : 'Write a message…'}
            />
            <button
              type="button"
              className="btn btn--primary"
              onClick={send}
              disabled={!text.trim()}
            >
              <IconSend size={14} />
              {isUk ? 'Надіслати' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
