import { useEffect, useRef, useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import Filters from "./components/Filters";
import TodoList from "./components/TodoList";
import ProgressBar from "./components/ProgressBar";

const STORAGE_KEY = "my_todos_v1";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [due, setDue] = useState("");
  const [categories, setCategories] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("created");
  const [dark, setDark] = useState(false);
  const dragId = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
      const theme = localStorage.getItem("dark_mode");
      setDark(theme === "1");
    } catch (e) {
      console.error("Failed to load todos", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("dark_mode", dark ? "1" : "0");
  }, [dark]);

  useEffect(() => {
    // schedule notifications for tasks with a due date in the future
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") Notification.requestPermission();

    todos.forEach((t) => {
      if (t.reminder && t.due && !t._notified) {
        const when = new Date(t.due).getTime() - Date.now();
        if (when > 0 && when < 1000 * 60 * 60 * 24 * 7) {
          setTimeout(() => {
            if (Notification.permission === "granted") {
              new Notification("Reminder: " + t.text, {
                body: t.due ? `Due: ${new Date(t.due).toLocaleString()}` : "",
              });
            }
            setTodos((prev) =>
              prev.map((p) => (p.id === t.id ? { ...p, _notified: true } : p)),
            );
          }, when);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      priority,
      due: due || null,
      categories: categories
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      createdAt: Date.now(),
      reminder: false,
    };
    setTodos((t) => [...t, newTodo]);
    setInput("");
    setPriority("Medium");
    setDue("");
    setCategories("");
  };

  const updateTodo = (id, patch) => {
    setTodos((t) => t.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const deleteTodo = (id) =>
    setTodos((t) => t.filter((todo) => todo.id !== id));

  const toggleTodo = (id) =>
    updateTodo(id, { completed: !todos.find((x) => x.id === id).completed });

  const clearCompleted = () =>
    setTodos((t) => t.filter((todo) => !todo.completed));

  const markAllComplete = () =>
    setTodos((t) => t.map((todo) => ({ ...todo, completed: true })));

  const deleteAll = () => {
    if (window.confirm("Delete all tasks? This cannot be undone."))
      setTodos([]);
  };

  const percentComplete = todos.length
    ? Math.round((todos.filter((t) => t.completed).length / todos.length) * 100)
    : 0;

  const filtered = todos
    .filter((t) => {
      if (filter === "Completed") return t.completed;
      if (filter === "Pending") return !t.completed;
      return true;
    })
    .filter((t) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        t.text.toLowerCase().includes(q) ||
        (t.categories || []).some((c) => c.toLowerCase().includes(q)) ||
        (t.priority || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "created") return a.createdAt - b.createdAt;
      if (sortBy === "due") {
        if (!a.due) return 1;
        if (!b.due) return -1;
        return new Date(a.due) - new Date(b.due);
      }
      if (sortBy === "priority") {
        const map = { High: 0, Medium: 1, Low: 2 };
        return map[a.priority] - map[b.priority];
      }
      if (sortBy === "alpha") return a.text.localeCompare(b.text);
      return 0;
    });

  const onDragStart = (e, id) => {
    dragId.current = id;
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (e, id) => {
    e.preventDefault();
    const fromId = dragId.current;
    if (fromId === id) return;
    const list = [...todos];
    const fromIdx = list.findIndex((x) => x.id === fromId);
    const toIdx = list.findIndex((x) => x.id === id);
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    setTodos(list);
  };

  const onDragOver = (e) => e.preventDefault();

  const toggleDark = () => setDark((d) => !d);

  return (
    <div className={`App ${dark ? "dark" : ""}`}>
      <div className="todo-container">
        <h1>My Todo List</h1>

        <TodoInput
          input={input}
          setInput={setInput}
          priority={priority}
          setPriority={setPriority}
          due={due}
          setDue={setDue}
          categories={categories}
          setCategories={setCategories}
          addTodo={addTodo}
          dark={dark}
          toggleDark={toggleDark}
          markAllComplete={markAllComplete}
          deleteAll={deleteAll}
        />

        <div className="meta-row">
          <div className="stats">
            <span>{todos.length} total</span>
            <span>{todos.filter((t) => t.completed).length} completed</span>
            <span>{todos.filter((t) => !t.completed).length} remaining</span>
          </div>

          <Filters
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        <ProgressBar percent={percentComplete} />

        <TodoList
          items={filtered}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
          deleteTodo={deleteTodo}
        />

        <div className="bottom-actions">
          {todos.some((t) => t.completed) && (
            <button onClick={clearCompleted} className="clear-btn">
              Clear Completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
