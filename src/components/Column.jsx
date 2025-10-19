import React from "react";
import TaskCard from "./TaskCard";

function Column({ column, handleAddTaskClick }) {
  return (
    <div
      key={column.id}
      className="w-80 bg-zinc-800/20 rounded-md p-4 flex-shrink-0 border-dotted border-2 border-zinc-700"
    >
      <h2 className="text-xl font-semibold mb-4 text-center">{column.title}</h2>

      <button
        className="w-full mb-4 p-2 bg-zinc-700/30 hover:bg-zinc-700/50 rounded-md text-sm cursor-pointer"
        onClick={() => handleAddTaskClick(column.id)}
      >
        + Add Task
      </button>

      <div className="flex flex-col gap-3">
        {column.tasks.map((task) =>
          column.tasks.length > 0 ? (
            <TaskCard key={task.id} task={task} />
          ) : (
            <p className="text-center text-zinc-500">No tasks</p>
          )
        )}
      </div>
    </div>
  );
}

export default Column;
