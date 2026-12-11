import { useDispatch, useSelector } from "react-redux";
import { updatePassportForm } from "../features/visa/passportSlice";
import type { RootState } from "../app/store";
import { useNavigate } from "react-router-dom";

export default function PassportFormPage() {
  const form = useSelector((state: RootState) => state.passport);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    dispatch(updatePassportForm({ [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/review");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-lg mx-auto">
      <div className="flex items-center justify-between text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
        <span>Passport Application</span>
        <span>Applicant Details</span>
      </div>
      <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
        <div className="bg-blue-600 h-full w-1/2 rounded-full"></div>
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Passport Application Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Full Name
          </label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            placeholder="e.g. Salman Mukhtar"
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Nationality
          </label>
          <input
            name="nationality"
            value={form.nationality}
            onChange={handleChange}
            required
            placeholder="e.g. Egyptian"
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Passport Number
          </label>
          <input
            name="passportNumber"
            value={form.passportNumber}
            onChange={handleChange}
            required
            placeholder="e.g. A12345678"
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition uppercase"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Passport Expiry Date
          </label>
          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Purpose
          </label>
          <select
            name="purpose"
            value={form.purpose}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="">Select Purpose</option>
            <option value="Tourism">Tourism</option>
            <option value="Business">Business</option>
            <option value="Study">Study</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transition mt-2"
        >
          Continue to Review →
        </button>
      </form>
    </div>
  );
}
