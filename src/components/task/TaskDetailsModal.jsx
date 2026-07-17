import {
  PRIORITY_COLORS,
  STATUS_COLORS,
} from "../../utils/constants";
export default function TaskDetailsModal({
  isOpen,
  task,
  onClose,
  onEdit,
}) 
{
  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Task Details
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>

        </div>

        <h3 className="text-xl font-semibold mb-4">
          {task.title}
        </h3>

        <p className="text-slate-600 mb-6">
          {task.description || "No description"}
        </p>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <p className="font-semibold mb-1">
              Priority
            </p>

            <span
              className="px-3 py-1 rounded-full text-white text-sm"
              style={{
                background: PRIORITY_COLORS[task.priority],
              }}
            >
              {task.priority}
            </span>
          </div>

          <div>
            <p className="font-semibold mb-1">
              Status
            </p>

            <span
              className="px-3 py-1 rounded-full text-white text-sm"
              style={{
                background: STATUS_COLORS[task.status],
              }}
            >
              {task.status}
            </span>
          </div>

          <div>
            <p className="font-semibold">
              Assignee
            </p>

            <p>{task.assignee}</p>
          </div>

          <div>
            <p className="font-semibold">
              Due Date
            </p>

            <p>
  {task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "-"}
</p>
          </div>
          <div>
         <p className="font-semibold">
         Created Date
        </p>

        <p>
        {new Date(task.createdAt).toLocaleDateString()}
        </p>
        </div>

          <div className="md:col-span-2">

            <p className="font-semibold">
              Labels
            </p>

            <div className="flex gap-2 mt-2 flex-wrap">

              {task.labels?.map((label) => (
                <span
                  key={label}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  {label}
                </span>
              ))}

            </div>

          </div>

        </div>

        <div className="flex justify-end gap-3 mt-8">

  <button
    onClick={() => {
      onClose();
      onEdit(task);
    }}
    className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-lg"
  >
    Edit
  </button>

  <button
    onClick={onClose}
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
  >
    Close
  </button>

</div>

      </div>

    </div>
  );
}