import React, { useState } from 'react'
import { EmptyState } from './ui'

export const FeedbackPanel = ({ user, feedback = [], onAdd, onDelete, onResolve, canManage = false }) => {
  const [text, setText] = useState('')
  const submit = e => { e.preventDefault(); if (!text.trim()) return; onAdd?.({ id: `fb-${Date.now()}`, authorId: user.id, author: user.name, role: user.role, text: text.trim(), createdAt: new Date().toISOString(), resolved: false }); setText('') }
  return <div className="portal-page"><div className="portal-section-head"><div><h2>Обратная связь</h2><p>Общайтесь с одноклассниками и оставляйте сообщения учителю</p></div></div>
    <form className="homework-submit-form" onSubmit={submit}><label className="lms-field"><span>Сообщение</span><textarea className="lms-textarea" rows={3} maxLength={1000} value={text} onChange={e => setText(e.target.value)} placeholder="Напишите сообщение" /></label><button className="btn btn-primary" type="submit">Опубликовать</button></form>
    <div className="student-homework-list">{feedback.map(item => <article className="student-homework-card" key={item.id}><strong>{item.author} · {item.role}</strong><p>{item.text}</p><small>{new Date(item.createdAt).toLocaleString('ru-RU')}</small>{item.resolved && <span className="lms-status status-success">Решено</span>}{(canManage || item.authorId === user.id) && <button className="btn btn-outline btn-sm" type="button" onClick={() => onDelete?.(item.id)}>Удалить</button>}{canManage && <button className="btn btn-outline btn-sm" type="button" onClick={() => onResolve?.(item.id)}>{item.resolved ? 'Открыть' : 'Отметить решённым'}</button>}</article>)}</div>
    {!feedback.length && <EmptyState icon="💬" title="Сообщений пока нет" text="Опубликуйте первое сообщение." />}</div>
}
