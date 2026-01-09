import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Page2 from "./pages/Page2";

export default function App() {
  const [page, setPage] = useState(0);

  return (
    <div className="w-full h-full overflow-hidden relative bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white ">
      
      {/* زرار فوق يمين */}
      <button
        onClick={() => setPage(page === 0 ? 1 : 0)}
        className="fixed top-4 right-4 z-[200] px-4 py-2 rounded-xl
                   bg-gradient-to-r from-cyan-400 to-blue-500
                   font-bold shadow-lg hover:scale-105 transition"
      >
        Go Page {page === 0 ? "2" : "1"}
      </button>

      {page === 0 ? <Dashboard /> : <Page2 />}
    </div>
  );
}
