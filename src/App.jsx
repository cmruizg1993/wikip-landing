import { BrowserRouter, Routes, Route } from "react-router-dom";
import ISPLanding from "./pages/ISPLanding";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ISPLanding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
