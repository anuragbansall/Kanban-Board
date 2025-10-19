import React, { useState } from "react";
import PopOver from "./PopOver";
import Column from "./Column";

function Board() {
  const [board, setBoard] = useState([
    {
      id: "todo",
      title: "To Do",
      tasks: [],
    },
    {
      id: "in-progress",
      title: "In Progress",
      tasks: [],
    },
    {
      id: "done",
      title: "Done",
      tasks: [],
    },
  ]);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [activeColumnId, setActiveColumnId] = useState(null);
  const [draggingTask, setDraggingTask] = useState(null);

  const handleAddTaskClick = (columnId) => {
    setIsPopoverOpen(true);
    setActiveColumnId(columnId);
  };

  const handleClosePopover = () => {
    setIsPopoverOpen(false);
    setNewTaskTitle("");
    setActiveColumnId(null);
  };

  const handleAddTask = (e, columnId) => {
    e.preventDefault();

    if (newTaskTitle.trim() === "") return;

    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
    };

    setBoard((prevBoard) =>
      prevBoard.map((column) =>
        column.id === columnId
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column
      )
    );

    setNewTaskTitle("");
    setIsPopoverOpen(false);
  };

  return (
    <div className="relative min-h-screen w-full flex justify-center items-start gap-6 overflow-x-auto p-10">
      {isPopoverOpen && (
        <PopOver
          handleAddTask={handleAddTask}
          activeColumnId={activeColumnId}
          newTaskTitle={newTaskTitle}
          setNewTaskTitle={setNewTaskTitle}
          handleClosePopover={handleClosePopover}
        />
      )}

      {board.map((column) => (
        <Column
          key={column.id}
          column={column}
          handleAddTaskClick={handleAddTaskClick}
          setDraggingTask={setDraggingTask}
          draggingTask={draggingTask}
          setBoard={setBoard}
          board={board}
        />
      ))}
    </div>
  );
}

export default Board;
