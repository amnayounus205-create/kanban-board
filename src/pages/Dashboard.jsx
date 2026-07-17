import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/common/StatCard";

import { useTask } from "../context/TaskContext";

import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaCalendarDay,
} from "react-icons/fa";

export default function Dashboard() {
  const { tasks } = useTask();

  const today = new Date().toISOString().split("T")[0];

  const totalTasks = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  const pending = tasks.filter(
    (task) => task.status !== "Done"
  ).length;

  const overdue = tasks.filter((task) => {
    if (!task.dueDate) return false;

    return (
      task.dueDate < today &&
      task.status !== "Done"
    );
  }).length;

  const todayTasks = tasks.filter(
    (task) =>
      task.dueDate === today &&
      task.status !== "Done"
  );

  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completed / totalTasks) * 100
        );

  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 5);

  const upcomingTasks = [...tasks]
    .filter(
      (task) =>
        task.dueDate &&
        task.status !== "Done"
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate) -
        new Date(b.dueDate)
    )
    .slice(0, 5);

  return (
    <DashboardLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Here's an overview of your
          project tasks.
        </p>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <StatCard
          title="Total Tasks"
          value={totalTasks}
          color="#2563EB"
          icon={<FaTasks />}
        />

        <StatCard
          title="Completed"
          value={completed}
          color="#22C55E"
          icon={<FaCheckCircle />}
        />

        <StatCard
          title="Pending"
          value={pending}
          color="#F59E0B"
          icon={<FaClock />}
        />

        <StatCard
          title="Overdue"
          value={overdue}
          color="#EF4444"
          icon={<FaExclamationTriangle />}
        />

      </div>

      {/* Progress */}

      <div className="bg-white rounded-2xl shadow border border-slate-200 p-6 mb-8">

        <div className="flex justify-between mb-3">

          <h2 className="text-xl font-semibold">
            Overall Progress
          </h2>

          <span className="font-bold text-blue-600">
            {progress}%
          </span>

        </div>

        <div className="w-full bg-slate-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>

      {/* Today's Tasks */}

      <div className="bg-white rounded-2xl shadow border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3 mb-5">

          <FaCalendarDay
            className="text-blue-600"
            size={22}
          />

          <h2 className="text-xl font-semibold">
            Today's Tasks
          </h2>

        </div>

        {todayTasks.length === 0 ? (

          <div className="text-center py-8">

            <p className="text-5xl mb-2">
              🎉
            </p>

            <p className="text-slate-500">
              No tasks due today.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {todayTasks.map((task) => (

              <div
                key={task.id}
                className="flex justify-between items-center border-b pb-3"
              >

                <div>

                  <h3 className="font-semibold">
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {task.assignee}
                  </p>

                </div>

                <span className="text-blue-600 font-medium">
                  {task.priority}
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* Recent + Upcoming */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent */}

        <div className="bg-white rounded-2xl shadow border border-slate-200 p-6">

          <h2 className="text-xl font-semibold mb-5">
            Recent Tasks
          </h2>

          {recentTasks.length === 0 ? (

            <p className="text-slate-400">
              No tasks available.
            </p>

          ) : (

            <div className="space-y-4">

              {recentTasks.map((task) => (

                <div
                  key={task.id}
                  className="flex justify-between border-b pb-3"
                >

                  <div>

                    <p className="font-semibold">
                      {task.title}
                    </p>

                    <p className="text-sm text-slate-500">
                      {task.status}
                    </p>

                  </div>

                  <span className="text-sm font-medium">
                    {task.priority}
                  </span>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Upcoming */}

        <div className="bg-white rounded-2xl shadow border border-slate-200 p-6">

          <h2 className="text-xl font-semibold mb-5">
            Upcoming Deadlines
          </h2>

          {upcomingTasks.length === 0 ? (

            <p className="text-slate-400">
              No upcoming deadlines.
            </p>

          ) : (

            <div className="space-y-4">

              {upcomingTasks.map((task) => (

                <div
                  key={task.id}
                  className="flex justify-between border-b pb-3"
                >

                  <div>

                    <p className="font-semibold">
                      {task.title}
                    </p>

                    <p className="text-sm text-slate-500">
                      {task.assignee}
                    </p>

                  </div>

                  <span className="text-red-500 font-medium">
                    {task.dueDate}
                  </span>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </DashboardLayout>
  );
}