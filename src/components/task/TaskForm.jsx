import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Button from "../common/Button";
import { useTask } from "../../context/TaskContext";

import {
  STATUS,
  PRIORITY,
  DEFAULT_ASSIGNEES,
  DEFAULT_LABELS,
} from "../../utils/constants";

import { generateId } from "../../utils/helpers";

export default function TaskForm({
  closeModal,
  editTask = null,
}) {
  const { createTask, updateTask } = useTask();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      priority: "Medium",
      status: "Todo",
      dueDate: "",
      assignee: DEFAULT_ASSIGNEES[0],
      label: DEFAULT_LABELS[0],
    },
  });

  useEffect(() => {
    if (editTask) {
      reset({
        title: editTask.title,
        description: editTask.description,
        priority: editTask.priority,
        status: editTask.status,
        dueDate: editTask.dueDate,
        assignee: editTask.assignee,
        label: editTask.labels?.[0] || DEFAULT_LABELS[0],
      });
    }
  }, [editTask, reset]);

  const onSubmit = (data) => {
    if (editTask) {
      updateTask({
        ...editTask,
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        assignee: data.assignee,
        labels: [data.label],
        status: data.status,
      });

      toast.success("Task Updated Successfully!");
    } else {
      createTask({
        id: generateId(),
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        assignee: data.assignee,
        labels: [data.label],
        status: data.status,
        createdAt: new Date().toISOString(),
      });

      toast.success("Task Created Successfully!");
    }

    reset();
    closeModal();
  };

  return (
    <>
      <h2 className="text-3xl font-bold mb-6">
        {editTask ? "Edit Task" : "Create New Task"}
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            e.target.tagName !== "TEXTAREA"
          ) {
            e.preventDefault();
          }
        }}
        className="space-y-5"
      >
        <input
          {...register("title", {
            required: "Task title is required",
          })}
          placeholder="Task Title"
          className="w-full border rounded-xl p-3"
        />

        <textarea
          {...register("description")}
          placeholder="Description"
          rows={4}
          className="w-full border rounded-xl p-3"
        />

        <div className="grid md:grid-cols-2 gap-4">

          <select
            {...register("priority")}
            className="border rounded-xl p-3"
          >
            {Object.values(PRIORITY).map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>

          <select
            {...register("status")}
            className="border rounded-xl p-3"
          >
            {Object.values(STATUS).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <input
            type="date"
            {...register("dueDate")}
            className="border rounded-xl p-3"
          />

          <input
  type="text"
  placeholder="Assign to (e.g. John Smith)"
  {...register("assignee", {
    required: "Assignee is required",
  })}
  className="border rounded-xl p-3"
/>

          <input
  type="text"
  placeholder="Task Label"
  {...register("label")}
  className="border rounded-xl p-3 md:col-span-2"
/>

        </div>

        <div className="flex justify-end gap-4">

          <Button
            type="button"
            variant="secondary"
            onClick={closeModal}
          >
            Cancel
          </Button>

          <Button type="submit">
            {editTask ? "Update Task" : "Create Task"}
          </Button>

        </div>

      </form>
    </>
  );
}