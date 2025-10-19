import React from "react";

function TaskCard({ task }) {
  return (
    <div
      key={task.id}
      className="bg-zinc-700/30 hover:bg-zinc-700/50 rounded-md p-6 cursor-pointer border-dotted border-2 border-zinc-600"
    >
      {task.title}
    </div>
  );
}

export default TaskCard;
