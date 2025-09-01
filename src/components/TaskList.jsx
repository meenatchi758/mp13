import React from "react";

// Functional Component with tasks as props
const TaskList = ({ tasks }) => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Task List</h2>
      <ul style={styles.list}>
        {tasks && tasks.length > 0 ? (
          tasks.map((task, index) => (
            <li key={index} style={styles.item}>
              ✅ {task}
            </li>
          ))
        ) : (
          <p style={styles.empty}>No tasks available</p>
        )}
      </ul>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    width: "350px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: "15px",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  item: {
    fontSize: "18px",
    padding: "8px",
    margin: "5px 0",
    borderRadius: "5px",
    backgroundColor: "#e6f7ff",
    color: "#007acc",
  },
  empty: {
    textAlign: "center",
    color: "#999",
  },
};

export default TaskList;
