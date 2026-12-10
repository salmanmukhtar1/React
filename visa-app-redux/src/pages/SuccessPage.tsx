import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 sm:p-12 max-w-lg mx-auto text-center">
      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl font-bold">
        ✓
      </div>
      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
        Application Submitted!
      </h2>
      <p className="text-slate-600 mb-8 leading-relaxed">
        Thank you! Your visa application has been received and we will process
        your request soon.
      </p>
      <Link
        to="/"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition"
      >
        Return Home
      </Link>
    </div>
  );
}
