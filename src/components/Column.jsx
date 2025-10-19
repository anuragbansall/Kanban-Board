import React from "react";
import TaskCard from "./TaskCard";

function Column({
  column,
  handleAddTaskClick,
  setDraggingTask,
  draggingTask,
  setBoard,
  board,
}) {
  const handleDrop = (e) => {
    e.preventDefault();
    if (!draggingTask) return;
    if (draggingTask.fromColumnId === column.id) return;

    // remove from old column and add to this one
    setBoard((prev) =>
      prev.map((col) => {
        if (col.id === draggingTask.fromColumnId) {
          // remove from old column
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== draggingTask.task.id),
          };
        } else if (col.id === column.id) {
          // add to this column
          return { ...col, tasks: [...col.tasks, draggingTask.task] };
        }
        return col;
      })
    );
    setDraggingTask(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      key={column.id}
      className="w-80 bg-zinc-800/20 rounded-md p-4 flex-shrink-0 border-dotted border-2 border-zinc-700"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h2 className="text-xl font-semibold mb-4 text-center">{column.title}</h2>

      <button
        className="w-full mb-4 p-2 bg-zinc-700/30 hover:bg-zinc-700/50 rounded-md text-sm cursor-pointer"
        onClick={() => handleAddTaskClick(column.id)}
      >
        + Add Task
      </button>

      <div className="flex flex-col gap-3">
        {column.tasks.length > 0 ? (
          column.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              setDraggingTask={setDraggingTask}
              column={column}
            />
          ))
        ) : (
          <p className="text-center text-zinc-500">No tasks</p>
        )}
      </div>
    </div>
  );
}

export default Column;
