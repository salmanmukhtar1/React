import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { resetForm } from "../features/visa/visaSlice";
import { useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const form = useSelector((state: RootState) => state.visa);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleConfirm = () => {
    dispatch(resetForm());
    navigate("/success");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
        <span>Step 2 of 2</span>
        <span>Final Verification</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
        <div className="bg-blue-600 h-full w-full rounded-full"></div>
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mb-2">
        Review Your Application
      </h2>
      <p className="text-sm text-slate-500 mb-6">
        Please verify that your details match your passport before submitting.
      </p>

      <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200 mb-6">
        <div className="px-4 py-3.5 flex justify-between">
          <span className="text-sm text-slate-500">Full Name</span>
          <span className="text-sm font-semibold text-slate-900">
            {form.fullName || "—"}
          </span>
        </div>
        <div className="px-4 py-3.5 flex justify-between">
          <span className="text-sm text-slate-500">Nationality</span>
          <span className="text-sm font-semibold text-slate-900">
            {form.nationality || "—"}
          </span>
        </div>
        <div className="px-4 py-3.5 flex justify-between">
          <span className="text-sm text-slate-500">Passport Number</span>
          <span className="text-sm font-semibold text-slate-900 uppercase">
            {form.passportNumber || "—"}
          </span>
        </div>
        <div className="px-4 py-3.5 flex justify-between">
          <span className="text-sm text-slate-500">Purpose</span>
          <span className="text-sm font-semibold text-blue-700">
            {form.purpose || "—"}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate("/apply")}
          className="w-1/2 border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl transition"
        >
          ← Edit Details
        </button>
        <button
          onClick={handleConfirm}
          className="w-1/2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl shadow-md transition"
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
}
