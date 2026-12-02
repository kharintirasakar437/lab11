import { useParams } from "react-router-dom";
import TodoList from "./TodoList.jsx";

// Reads the :filter URL param (all | active | completed) and shows the
// matching todos. Unknown filters fall back to showing everything.
export default function TodoView({ todos, onToggle, onDelete }) {
  const { filter } = useParams();

  const visible = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  return <TodoList todos={visible} onToggle={onToggle} onDelete={onDelete} />;
}
