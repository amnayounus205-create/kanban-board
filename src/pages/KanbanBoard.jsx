import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import TaskColumn from "../components/task/TaskColumn";
import SearchFilterBar from "../components/task/SearchFilterBar";
import TaskModal from "../components/task/TaskModal";
import TaskForm from "../components/task/TaskForm";
import Button from "../components/common/Button";

import { useTask } from "../context/TaskContext";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import { arrayMove } from "@dnd-kit/sortable";

export default function KanbanBoard() {
  const { tasks, setTasks } = useTask();

  const sensors = useSensors(useSensor(PointerSensor));

  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [assignee, setAssignee] = useState("");
  const [sort, setSort] = useState("");

  const filteredTasks = tasks
    .filter((task) => {
      const matchTitle = task.title
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchPriority = priority ? task.priority === priority : true;

      const matchStatus = status ? task.status === status : true;

      const matchAssignee = assignee ? task.assignee === assignee : true;

      return matchTitle && matchPriority && matchStatus && matchAssignee;
    })
    .sort((a, b) => {
      if (sort === "dueAsc") {
        return (
          new Date(a.dueDate || "9999-12-31") -
          new Date(b.dueDate || "9999-12-31")
        );
      }

      if (sort === "dueDesc") {
        return (
          new Date(b.dueDate || "1900-01-01") -
          new Date(a.dueDate || "1900-01-01")
        );
      }

      return 0;
    });

  const todo = filteredTasks.filter((t) => t.status === "Todo");
  const progress = filteredTasks.filter((t) => t.status === "In Progress");
  const review = filteredTasks.filter((t) => t.status === "Review");
  const done = filteredTasks.filter((t) => t.status === "Done");

  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;

    const activeTask = tasks.find((task) => task.id === active.id);
    if (!activeTask) return;

    const columns = ["Todo", "In Progress", "Review", "Done"];

    // Dropped directly on column
    if (columns.includes(over.id)) {
      const updated = tasks.map((task) =>
        task.id === active.id
          ? {
              ...task,
              status: over.id,
            }
          : task
      );

      setTasks(updated);
      return;
    }

    // Dropped over another task
    const overTask = tasks.find((task) => task.id === over.id);
    if (!overTask) return;

    const oldIndex = tasks.findIndex((task) => task.id === active.id);
    const newIndex = tasks.findIndex((task) => task.id === over.id);

    let updated = arrayMove(tasks, oldIndex, newIndex);

    updated = updated.map((task) =>
      task.id === active.id
        ? {
            ...task,
            status: overTask.status,
          }
        : task
    );

    setTasks(updated);
  }

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold"> Board</h1>
          <p className="text-slate-500 mt-1">
            Drag cards between columns to update status.
          </p>
        </div>

        <Button onClick={() => setOpen(true)}>+ New Task</Button>
      </div>

      <SearchFilterBar
        search={search}
        setSearch={setSearch}
        priority={priority}
        setPriority={setPriority}
        status={status}
        setStatus={setStatus}
        assignee={assignee}
        setAssignee={setAssignee}
        sort={sort}
        setSort={setSort}
      />

      {/* Corrected JSX Nesting Here */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6">
          <TaskColumn title="Todo" tasks={todo} color="#94A3B8" />

          <TaskColumn title="In Progress" tasks={progress} color="#F59E0B" />

          <TaskColumn title="Review" tasks={review} color="#8B5CF6" />

          <TaskColumn title="Done" tasks={done} color="#22C55E" />
        </div>
      </DndContext>

      <TaskModal isOpen={open} onClose={() => setOpen(false)}>
        <TaskForm closeModal={() => setOpen(false)} />
      </TaskModal>
    </DashboardLayout>
  );
}