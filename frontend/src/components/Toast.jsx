import { useEffect } from "react";
import { CheckCircleIcon, InfoCircleIcon } from "./Icons";

export default function Toast({ type = "success", message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  const ok = type === "success";
  return (
    <div
      role="status"
      className={`fixed right-6 top-6 z-50 flex items-center gap-2 rounded-md border bg-white px-4 py-3 text-sm shadow-lg ${
        ok ? "border-green-200 text-green-700" : "border-danger/40 text-danger"
      }`}
    >
      {ok ? <CheckCircleIcon /> : <InfoCircleIcon />}
      <span className="text-ink">
        <span className="font-medium">{ok ? "Success:" : "Error:"}</span> {message}
      </span>
    </div>
  );
}