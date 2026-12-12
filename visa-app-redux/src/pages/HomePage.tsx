import { Link } from "react-router-dom";

export default function 
HomePage() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 sm:p-12 text-center">
      <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
        Official Electronic Portal
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
        Visa Application Portal
      </h1>
      <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Submit your travel visa request online in three simple steps. Fast,
        paperless, and tracked securely.
      </p>

      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8 text-xs text-slate-600">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="font-bold text-blue-700 text-sm mb-1">1. Fill</div>
          Enter details
        </div>
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="font-bold text-blue-700 text-sm mb-1">2. Review</div>
          Verify info
        </div>
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
          <div className="font-bold text-blue-700 text-sm mb-1">3. Submit</div>
          Instant receipt
        </div>
      </div>

      <Link
        to="/apply"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition"
      >
        Start Your Application →
      </Link>
    </div>
  );
}
