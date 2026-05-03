const Toast = ({ message, type = "success" }) => {
  if (!message) return null;
  const base =
    "fixed top-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm";
  const styles =
    type === "error"
      ? "bg-rose-600/90 text-white"
      : "bg-emerald-600/90 text-white";
  return <div className={`${base} ${styles}`}>{message}</div>;
};

export default Toast;
