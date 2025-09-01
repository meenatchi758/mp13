import React from "react";
import TaskList from "./components/TaskList";

function App() {
  const myTasks = [
    "Finish React assignment",
    "Read JavaScript documentation",
    "Practice coding challenges",
    "Prepare for interview",
  ];

  return (
    <div>
      {/* Pass tasks as props */}
      <TaskList tasks={myTasks} />

      {/* Example with no tasks */}
      <TaskList tasks={[]} />
    </div>
  );
}

export default App;
