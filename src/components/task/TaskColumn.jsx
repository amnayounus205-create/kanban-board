import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import toast from "react-hot-toast";

import DraggableTaskCard from "./DraggableTaskCard";
import ConfirmModal from "../common/ConfirmModal";
import TaskDetailsModal from "./TaskDetailsModal";
import TaskModal from "./TaskModal";
import TaskForm from "./TaskForm";

import { useTask } from "../../context/TaskContext";

export default function TaskColumn({
  title,
  tasks,
  color,
}) {
  const { deleteTask } = useTask();

  const {
    setNodeRef,
    isOver,
  } = useDroppable({
    id: title,
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const [showDetails, setShowDetails] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [showEdit, setShowEdit] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  function handleView(task) {
    setSelectedTask(task);
    setShowDetails(true);
  }

  function handleEdit(task) {
    setEditingTask(task);
    setShowEdit(true);
  }

  function handleDelete(task) {
    setTaskToDelete(task);
    setShowDeleteModal(true);
  }

  function confirmDelete() {
    deleteTask(taskToDelete.id);

    toast.success("Task deleted successfully!");

    setShowDeleteModal(false);
    setTaskToDelete(null);
  }

  return (
    <>
      <div
        ref={setNodeRef}
        className={`rounded-3xl border shadow-sm transition-all duration-300
        ${
          isOver
            ? "bg-blue-50 border-blue-300 shadow-md scale-[1.01]"
            : "bg-white border-slate-200"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">

          <div className="flex items-center gap-3">

            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />

            <h2 className="text-lg font-semibold text-slate-800">
              {title}
            </h2>

          </div>

          <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-semibold">
            {tasks.length}
          </span>

        </div>

        {/* Tasks */}

        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >

          <div className="p-5 space-y-4 min-h-[600px]">

            {tasks.length === 0 ? (

              <div className="h-40 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 text-sm">
                Drop tasks here
              </div>

            ) : (

              tasks.map((task) => (
                <DraggableTaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                  onClick={handleView}
                />
              ))

            )}

          </div>

        </SortableContext>

      </div>

      {/* Delete */}

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowDeleteModal(false);
          setTaskToDelete(null);
        }}
      />

      {/* Details */}

      <TaskDetailsModal
        isOpen={showDetails}
        task={selectedTask}
        onClose={() => {
          setShowDetails(false);
          setSelectedTask(null);
        }}
        onEdit={(task) => {
          setShowDetails(false);
          setEditingTask(task);
          setShowEdit(true);
        }}
      />

      {/* Edit */}

      <TaskModal
        isOpen={showEdit}
        onClose={() => {
          setShowEdit(false);
          setEditingTask(null);
        }}
      >
        <TaskForm
          editTask={editingTask}
          closeModal={() => {
            setShowEdit(false);
            setEditingTask(null);
          }}
        />
      </TaskModal>
    </>
  );
}