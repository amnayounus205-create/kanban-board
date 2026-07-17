import {
  PRIORITY_COLORS,
  STATUS_COLORS,
} from "../../utils/constants";

import {
  FaCalendarAlt,
  FaUser,
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import { GripVertical } from "lucide-react";

export default function TaskCard({
  task,
  onClick,
  onEdit,
  onDelete,
  dragHandleProps,
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow hover:shadow-lg transition-all h-64 flex flex-col p-4">

      {/* Header */}
      <div className="flex items-start justify-between">

        <div className="flex items-start gap-2 flex-1 min-w-0">

          {/* This button handles the dragging attributes */}
          <button
            {...dragHandleProps}
            className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-blue-600 mt-1 flex-shrink-0"
          >
            <GripVertical size={18} />
          </button>

          <h3
            onClick={() => onClick?.(task)}
            className="font-bold text-lg text-slate-800 cursor-pointer truncate"
          >
            {task.title}
          </h3>

        </div>

        <div className="flex items-center gap-2 ml-3 flex-shrink-0">

          <button
            onClick={() => onClick?.(task)}
            className="text-blue-600 hover:text-blue-800"
          >
            <FaEye />
          </button>

          <button
            onClick={() => onEdit?.(task)}
            className="text-amber-500 hover:text-amber-700"
          >
            <FaEdit />
          </button>

          <button
            onClick={() => onDelete?.(task)}
            className="text-red-500 hover:text-red-700"
          >
            <FaTrash />
          </button>

        </div>

      </div>

      {/* Description */}
      <div className="flex-1 mt-3 overflow-hidden">

        <p className="text-sm text-slate-500 line-clamp-4 break-words">
          {task.description || "No description"}
        </p>

      </div>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap mb-4">

        <span
          className="px-2 py-1 rounded-full text-xs text-white"
          style={{
            background: PRIORITY_COLORS[task.priority],
          }}
        >
          {task.priority}
        </span>

        <span
          className="px-2 py-1 rounded-full text-xs text-white"
          style={{
            background: STATUS_COLORS[task.status],
          }}
        >
          {task.status}
        </span>

      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-sm text-slate-500 border-t pt-3">

        <div className="flex items-center gap-2">
          <FaCalendarAlt />
          <span>{task.dueDate || "-"}</span>
        </div>

        <div className="flex items-center gap-2">
          <FaUser />
          <span>{task.assignee}</span>
        </div>

      </div>

    </div>
  );
}