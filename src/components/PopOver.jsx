import React from "react";

function PopOver({
  handleAddTask,
  activeColumnId,
  newTaskTitle,
  setNewTaskTitle,
  handleClosePopover,
}) {
  return (
    <div className="absolute inset-0 flex items-center bg-black/80 justify-center z-10">
      <form
        className="bg-zinc-800/50 border-2 border-zinc-700 p-6 rounded-md w-96"
        onSubmit={(e) => handleAddTask(e, activeColumnId)}
      >
        <h2 className="text-2xl font-semibold mb-4">Add New Task</h2>
        <input
          type="text"
          className="bg-zinc-800 p-2 rounded-md w-full mb-4 outline-none border-2 border-zinc-700 focus:border-zinc-400"
          placeholder="Task title"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <div className="flex gap-3">
          <button className="w-full p-2 bg-zinc-600 hover:bg-zinc-700 rounded-md cursor-pointer">
            Add Task
          </button>
          <button
            className="w-full p-2 bg-zinc-600 hover:bg-zinc-700 rounded-md cursor-pointer"
            onClick={handleClosePopover}
          >
            Close
          </button>
        </div>
      </form>
    </div>
  );
}

export default PopOver;
