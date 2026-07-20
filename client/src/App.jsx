import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import FoundItems from "./pages/FoundItems";
import FoundItemDetails from "./pages/FoundItemDetails";
import ClaimItem from "./pages/ClaimItem";
import MyClaims from "./pages/MyClaims";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-3">
        404
      </p>
      <h1 className="font-display text-3xl font-medium text-ink mb-2">
        This ticket doesn't exist
      </h1>
      <p className="text-ink/60">
        The page you're looking for was never logged.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-parchment">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/found-items" replace />} />
          <Route path="/found-items" element={<FoundItems />} />
          <Route path="/found-items/:id" element={<FoundItemDetails />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/found-items/:id/claim" element={<ClaimItem />} />
          <Route path="/my-claims" element={<MyClaims />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
