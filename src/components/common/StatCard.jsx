export default function StatCard({
  title,
  value,
  color,
  icon,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 hover:shadow-xl transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-500 text-sm font-medium">
            {title}
          </p>

          <h2
            className="text-4xl font-bold mt-3"
            style={{ color }}
          >
            {value}
          </h2>

        </div>

        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl"
          style={{
            background: color,
          }}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}