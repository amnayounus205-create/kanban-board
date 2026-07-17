import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("kanbanTasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Global Search
  const [search, setSearch] = useState("");

  // Notifications
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    localStorage.setItem(
      "kanbanTasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    const list = [];

    tasks.forEach((task) => {
      if (
        task.dueDate &&
        task.dueDate === today &&
        task.status !== "Done"
      ) {
        list.push({
          id: task.id + "-today",
          message: `"${task.title}" is due today`,
        });
      }

      if (
        task.dueDate &&
        new Date(task.dueDate) < new Date(today) &&
        task.status !== "Done"
      ) {
        list.push({
          id: task.id + "-overdue",
          message: `"${task.title}" is overdue`,
        });
      }

      if (task.status === "Done") {
        list.push({
          id: task.id + "-done",
          message: `"${task.title}" completed`,
        });
      }
    });

    setNotifications(list);
  }, [tasks]);

  const createTask = (task) => {
    setTasks((prev) => [
      ...prev,
      {
        ...task,
        order: prev.filter(
          (t) => t.status === task.status
        ).length,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);
  };

  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id
          ? {
              ...updatedTask,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,

        createTask,
        updateTask,
        deleteTask,

        search,
        setSearch,

        notifications,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTask = () => useContext(TaskContext);