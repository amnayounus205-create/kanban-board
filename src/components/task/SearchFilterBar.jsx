import {
  PRIORITY,
  STATUS,
  DEFAULT_ASSIGNEES,
} from "../../utils/constants";

export default function SearchFilterBar({
  search,
  setSearch,
  priority,
  setPriority,
  status,
  setStatus,
  assignee,
  setAssignee,
  sort,
  setSort,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5 mb-6 grid lg:grid-cols-5 md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg p-3"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option value="">All Priorities</option>

        {Object.values(PRIORITY).map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option value="">All Status</option>

        {Object.values(STATUS).map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option value="">All Assignees</option>

        {DEFAULT_ASSIGNEES.map((person) => (
          <option key={person} value={person}>
            {person}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option value="">Sort by</option>
        <option value="dueAsc">Due Date ↑</option>
        <option value="dueDesc">Due Date ↓</option>
      </select>

    </div>
  );
}