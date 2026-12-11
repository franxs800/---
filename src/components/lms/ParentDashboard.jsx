import React from 'react'
import { getAttendanceRate, formatDateShortRu } from '../../data/lmsData'
import { DashboardShell, EmptyState } from './ui'

export const ParentDashboard = ({ user, courses, homeworks, attendance, testProgress, onLogout, onGoSite }) => {
  const childCourses = courses.filter(c => (c.studentIds || []).includes(user.studentId))
  const childHomework = homeworks.filter(h => childCourses.some(c => c.id === h.courseId))
  const schedule = childCourses.flatMap(course => (course.schedule || []).map(slot => ({ ...slot, course })))
  const scores = childHomework.flatMap(hw => { const submission = hw.submissions?.[user.studentId]; return submission?.status === 'graded' ? [{ title: hw.title, grade: submission.grade, feedback: submission.feedback }] : [] })
  const lessonResults = Object.entries(testProgress || {}).map(([id, result]) => ({ id, result }))
  return <DashboardShell user={user} role="parent" roleTitle="Родитель" sectionSubtitle="Учебные данные ребёнка" navItems={[{ id: 'home', label: 'Обзор ребёнка', icon: '🎓' }]} activeSection="home" onSectionChange={() => {}} onLogout={onLogout} onGoSite={onGoSite}>
    <div className="portal-page"><div className="portal-section-head"><div><h2>Кабинет родителя</h2><p>Данные ученика: {user.childName || user.name}</p></div></div>
      <h3>Расписание</h3>{schedule.length ? schedule.map((s,i)=><article className="student-homework-card" key={i}><strong>{s.day} · {s.time}</strong><p>{s.course.title} · {s.course.teacherName}</p></article>) : <EmptyState title="Расписание пока не задано" text="" />}
      <h3>Посещаемость</h3>{childCourses.map(c=><article className="student-homework-card" key={c.id}><strong>{c.title}</strong><p>{getAttendanceRate(attendance,c.id,user.studentId) ?? '—'}% занятий посещено</p></article>)}
      <h3>Домашние задания и оценки</h3>{childHomework.map(hw=>{const sub=hw.submissions?.[user.studentId];return <article className="student-homework-card" key={hw.id}><strong>{hw.title}</strong><p>Срок: {formatDateShortRu(hw.dueDate)} · {sub?.status==='graded'?`Оценка: ${sub.grade}`:sub?'На проверке':'К сдаче'}</p>{sub?.feedback&&<p>Комментарий: {sub.feedback}</p>}</article>})}
      <h3>Рейтинг по тестам</h3>{lessonResults.length?lessonResults.map(({id,result})=><p key={id}>Урок {id}: {result.correctCount || 0} верных из {result.totalAnswered || 0}</p>):<p>Результатов тестов пока нет.</p>}{scores.map((s,i)=><p key={i}>{s.title}: {s.grade}</p>)}
    </div>
  </DashboardShell>
}
