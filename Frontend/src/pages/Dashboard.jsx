import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import Spinner from "../components/ui/Spinner";
import Card from "../components/ui/Card";
import Toast from "../components/ui/Toast";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/tasks");
      setTasks(data);
    } catch (error) {
      setToast({ type: "error", message: "Failed to load tasks" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await axiosClient.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setToast({ type: "success", message: "Task deleted" });
    } catch {
      setToast({ type: "error", message: "Failed to delete task" });
    }
  };

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <>
      <Toast message={toast?.message} type={toast?.type} />
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold mb-1">Dashboard</h2>
            <p className="text-sm text-slate-400">
              Overview of your tasks and productivity.
            </p>
          </div>
          <Link to="/tasks/new" className="btn-primary">
            ➕ New Task
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <p className="text-xs text-slate-400 mb-1">Total tasks</p>
            <p className="text-2xl font-semibold">{stats.total}</p>
          </Card>
          <Card>
            <p className="text-xs text-slate-400 mb-1">To do</p>
            <p className="text-xl text-amber-400">{stats.todo}</p>
          </Card>
          <Card>
            <p className="text-xs text-slate-400 mb-1">In progress</p>
            <p className="text-xl text-sky-400">{stats.inProgress}</p>
          </Card>
          <Card>
            <p className="text-xs text-slate-400 mb-1">Completed</p>
            <p className="text-xl text-emerald-400">{stats.done}</p>
          </Card>
        </div>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Recent tasks</h3>
          </div>
          {loading ? (
            <Spinner />
          ) : tasks.length === 0 ? (
            <p className="text-sm text-slate-400">
              No tasks yet. Create your first one.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 text-left">Title</th>
                    <th className="py-2 text-left">Status</th>
                    <th className="py-2 text-left">Priority</th>
                    <th className="py-2 text-left">Due</th>
                    <th className="py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr
                      key={task._id}
                      className="border-b border-slate-800/80 hover:bg-slate-900/60 transition-colors"
                    >
                      <td className="py-2">
                        <Link
                          to={`/tasks/${task._id}`}
                          className="hover:underline"
                        >
                          {task.title}
                        </Link>
                      </td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            task.status === "done"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : task.status === "in-progress"
                                ? "bg-sky-500/20 text-sky-300"
                                : "bg-slate-500/20 text-slate-300"
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td className="py-2">
                        <span className="text-xs uppercase tracking-wide text-slate-400">
                          {task.priority}
                        </span>
                      </td>
                      <td className="py-2 text-slate-400">
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="py-2 text-right space-x-2">
                        <Link
                          to={`/tasks/${task._id}/edit`}
                          className="text-xs px-3 py-1 rounded-lg border border-slate-600 hover:bg-slate-800/70 transition"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="text-xs px-3 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-700 text-white transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </>
  );
};

export default Dashboard;
