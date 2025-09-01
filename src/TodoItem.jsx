import { useState } from "react";
import { TrashIcon } from "@heroicons/react/24/solid";

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(tarea.text);

  const handleSave = () => {
    if (editText.trim()) {
      editarTarea(tarea.id, editText.trim());  // Llamamos a la función de editar
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-3 justify-between border-b border-gray-300 p-3 shadow-sm rounded">
      {isEditing ? (
        <input
          type="text"
          className="flex-1 p-2 border rounded"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span className={tarea.completed ? "line-through" : "text-gray-400"}>
          {tarea.text}
        </span>
      )}

      <div className="flex items-center gap-2">
        <input
          className="w-4 h-4"
          type="checkbox"
          checked={tarea.completed}
          onChange={() => toggleCompleted(tarea.id)}
        />

        <button onClick={() => eliminarTarea(tarea.id)}>
          <TrashIcon className="w-5 h-5 text-red-500" />
        </button>

        {/* Botón de edición con emoji de lápiz */}
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white p-2 rounded"
          >
            Guardar
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 text-xl"
          >
            ✏️ {/* Emoji de lápiz */}
          </button>
        )}
      </div>
    </div>
  );
}
