import { BrowserRouter, Route, Routes } from "react-router";
import Index from "./pages/Index";
import Navbar from "./Layout/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" index element={<Index />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
