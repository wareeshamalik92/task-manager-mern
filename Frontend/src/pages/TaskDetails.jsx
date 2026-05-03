import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import Spinner from "../components/ui/Spinner";
import Toast from "../components/ui/Toast";
import Card from "../components/ui/Card";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const { data } = await axiosClient.get(`/tasks/${id}`);
        setTask(data);
      } catch {
        setToast({ type: "error", message: "Failed to load task" });
      } finally {
        setLoading(false);
      }
    };
    loadTask();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this task?")) return;
    try {
      await axiosClient.delete(`/tasks/${id}`);
      navigate("/dashboard");
    } catch {
      setToast({ type: "error", message: "Failed to delete task" });
    }
  };

  if (loading) return <Spinner />;
  if (!task) return <p>Task not found.</p>;

  return (
    <>
      <Toast message={toast?.message} type={toast?.type} />
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Task details</h2>
          <div className="flex gap-2">
            <Link
              to={`/tasks/${task._id}/edit`}
              className="text-xs px-3 py-1 rounded-lg border border-slate-600 hover:bg-slate-800/70"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="text-xs px-3 py-1 rounded-lg bg-rose-600/80 hover:bg-rose-700 text-white"
            >
              Delete
            </button>
          </div>
        </div>
        <Card>
          <h3 className="text-xl font-semibold mb-2">{task.title}</h3>
          <p className="text-sm text-slate-300 mb-4">
            {task.description || "No description"}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-slate-400 text-xs uppercase mb-1">Status</p>
              <p>{task.status}</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase mb-1">Priority</p>
              <p>{task.priority}</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase mb-1">Due date</p>
              <p>
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "Not set"}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default TaskDetails;
