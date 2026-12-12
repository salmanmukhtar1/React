import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import VisaFormPage from "./pages/VisaFormPage";
import PassportFormPage from "./pages/PassportFormPage";
import ReviewPage from "./pages/ReviewPage";
import SuccessPage from "./pages/SuccessPage";
import UserList from "./pages/UserList";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-blue-700 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
            <span className="bg-white text-blue-700 px-2 py-0.5 rounded font-extrabold text-sm">
              e-VISA
            </span>
            <span>Global Visa Portal</span>
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-blue-100">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <Link to="/apply" className="hover:text-white transition">
              Visa Form
            </Link>
            <Link to="/passport" className="hover:text-white transition">
              Passport Form
            </Link>
            <Link to="/review" className="hover:text-white transition">
              Review
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/apply" element={<VisaFormPage />} />
            <Route path="/passport" element={<PassportFormPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/users" element={<UserList />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
