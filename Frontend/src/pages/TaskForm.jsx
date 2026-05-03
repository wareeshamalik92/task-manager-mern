import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import Spinner from "../components/ui/Spinner";
import Toast from "../components/ui/Toast";
import Card from "../components/ui/Card";

const TaskForm = () => {
  const { id } = useParams(); // if exists => edit
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [values, setValues] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    dueDate: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const { data } = await axiosClient.get(`/tasks/${id}`);
        setValues({
          title: data.title,
          description: data.description || "",
          status: data.status,
          priority: data.priority,
          dueDate: data.dueDate ? data.dueDate.split("T")[0] : "",
        });
      } catch {
        setToast({ type: "error", message: "Failed to load task" });
      } finally {
        setLoading(false);
      }
    };
    if (isEdit) loadTask();
  }, [id, isEdit]);

  const validate = () => {
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = "Title is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      if (isEdit) {
        await axiosClient.put(`/tasks/${id}`, values);
        setToast({ type: "success", message: "Task updated" });
      } else {
        await axiosClient.post("/tasks", values);
        setToast({ type: "success", message: "Task created" });
      }
      setTimeout(() => navigate("/dashboard"), 800);
    } catch {
      setToast({ type: "error", message: "Failed to save task" });
    }
  };

  if (loading) return <Spinner />;

  return (
    <>
      <Toast message={toast?.message} type={toast?.type} />
      <div className="max-w-xl mx-auto">
        <Card>
          <h2 className="text-xl font-semibold mb-1">
            {isEdit ? "Edit task" : "Create new task"}
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            Fill the form below. Required fields are marked with *.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">
                Title <span className="text-rose-400">*</span>
              </label>
              <input
                name="title"
                value={values.title}
                onChange={handleChange}
                className={`neu-input w-full ${
                  errors.title ? "border-rose-500" : ""
                }`}
                placeholder="Design dashboard UI"
              />
              {errors.title && (
                <p className="text-xs text-rose-400 mt-1">{errors.title}</p>
              )}
            </div>
            <div>
              <label className="block text-sm mb-1">Description</label>
              <textarea
                name="description"
                value={values.description}
                onChange={handleChange}
                className="neu-input w-full min-h-[90px]"
                placeholder="Optional details..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm mb-1">Status</label>
                <select
                  name="status"
                  value={values.status}
                  onChange={handleChange}
                  className="neu-input w-full"
                >
                  <option value="todo">To do</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">Priority</label>
                <select
                  name="priority"
                  value={values.priority}
                  onChange={handleChange}
                  className="neu-input w-full"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">Due date</label>
                <input
                  type="date"
                  name="dueDate"
                  value={values.dueDate}
                  onChange={handleChange}
                  className="neu-input w-full"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-4 py-2 rounded-xl border border-slate-600 hover:bg-slate-800/70 text-sm"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary text-sm px-5">
                {isEdit ? "Save changes" : "Create task"}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </>
  );
};

export default TaskForm;
