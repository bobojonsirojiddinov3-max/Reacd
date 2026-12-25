import { useMemo, useState } from "react";
import { Plus, Search, Check, Trash2, LayoutDashboard, CalendarDays, Target, Sparkles } from "lucide-react";

const initialTasks = [
  { id: 1, title: "Изучить основы React", category: "Учёба", done: false, date: "Сегодня" },
  { id: 2, title: "Сделать дизайн главной страницы", category: "Проект", done: true, date: "Сегодня" },
  { id: 3, title: "Повторить JavaScript", category: "Учёба", done: false, date: "Завтра" },
  { id: 4, title: "Запланировать новую неделю", category: "Личное", done: false, date: "Завтра" }
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("Все");
  const [search, setSearch] = useState("");

  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchesFilter = filter === "Все" || (filter === "Выполнено" ? task.done : !task.done);
    return matchesFilter && task.title.toLowerCase().includes(search.toLowerCase());
  }), [tasks, filter, search]);

  const completed = tasks.filter(t => t.done).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;

  function addTask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([{ id: Date.now(), title: text.trim(), category: "Личное", done: false, date: "Сегодня" }, ...tasks]);
    setText("");
  }

  function toggleTask(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-icon"><Sparkles size={20}/></div><span>focus<span className="dot">.</span></span></div>
        <div className="side-label">МЕНЮ</div>
        <button className="nav-item active"><LayoutDashboard size={18}/> Обзор</button>
        <button className="nav-item" onClick={() => setFilter("Все")}><CalendarDays size={18}/> Все задачи</button>
        <button className="nav-item" onClick={() => setFilter("Выполнено")}><Check size={18}/> Выполненные</button>
        <div className="sidebar-bottom">
          <div className="mini-card"><div className="mini-icon"><Target size={18}/></div><strong>Маленькие шаги.</strong><p>Большие результаты начинаются сегодня.</p></div>
          <div className="profile"><div className="avatar">B</div><div><b>Мой профиль</b><small>Личный планировщик</small></div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar"><div><span className="eyebrow">ПОНЕДЕЛЬНИК, 25 ДЕКАБРЯ</span><h1>Твой рабочий стол</h1></div><div className="top-avatar">B</div></header>
        <section className="welcome">
          <div><span className="welcome-tag">✦ ТВОЙ ПРОГРЕСС</span><h2>Привет! Готов<br/>к новым <em>победам?</em></h2><p>Сосредоточься на важном. Остальное — шаг за шагом.</p></div>
          <div className="progress-wrap"><div className="progress-ring" style={{"--progress": `${progress}%`}}><div><strong>{progress}%</strong><small>готово</small></div></div><span>Общий прогресс</span></div>
          <div className="glow glow-one"></div><div className="glow glow-two"></div>
        </section>

        <section className="stats">
          <div className="stat-card"><span>Всего задач</span><strong>{tasks.length}</strong><small>В твоём списке</small><div className="stat-symbol purple">▤</div></div>
          <div className="stat-card"><span>Выполнено</span><strong>{completed}</strong><small>Отличная работа!</small><div className="stat-symbol green">✓</div></div>
          <div className="stat-card"><span>Осталось</span><strong>{tasks.length - completed}</strong><small>Ты справишься</small><div className="stat-symbol orange">◷</div></div>
        </section>

        <section className="task-section">
          <div className="section-heading"><div><span className="eyebrow">ТВОЙ СПИСОК</span><h2>Мои задачи</h2></div><div className="search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск задач..."/></div></div>
          <form className="add-form" onSubmit={addTask}><Plus size={19}/><input value={text} onChange={e => setText(e.target.value)} placeholder="Добавить новую задачу..."/><button type="submit">Добавить <Plus size={16}/></button></form>
          <div className="filters">{["Все", "Активные", "Выполнено"].map(item => <button key={item} className={filter === item ? "filter active-filter" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <div className="task-list">
            {visibleTasks.map(task => <article className={task.done ? "task done" : "task"} key={task.id}>
              <button className="check" onClick={() => toggleTask(task.id)} aria-label="Изменить статус">{task.done && <Check size={15}/>}</button>
              <div className="task-info"><strong>{task.title}</strong><div><span className="category">{task.category}</span><span className="task-date">· {task.date}</span></div></div>
              <button className="delete" onClick={() => deleteTask(task.id)} aria-label="Удалить задачу"><Trash2 size={17}/></button>
            </article>)}
            {visibleTasks.length === 0 && <div className="empty">Задач не найдено. Добавь новую задачу выше.</div>}
          </div>
        </section>
        <footer>FOCUS <span>·</span> Планируй осознанно. Действуй уверенно.</footer>
      </main>
    </div>
  );
}