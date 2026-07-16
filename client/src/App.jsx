import { BrowserRouter, Routes, Route } from "react-router-dom";

import FoundItems from "./pages/FoundItems";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route 
          path="/found-items" 
          element={<FoundItems />} 
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;