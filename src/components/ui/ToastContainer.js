import { useAppContext } from "../../context/AppContext";

function ToastContainer() {
  const { toasts, removeToast } = useAppContext();

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <p>{toast.message}</p>
          <button onClick={() => removeToast(toast.id)} aria-label="Close notification">
            x
          </button>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
