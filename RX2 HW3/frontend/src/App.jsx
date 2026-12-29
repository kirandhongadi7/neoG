import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home/Home";
import Inventory from "./pages/Inventory/Inventory";
import RemovedItems from "./pages/RemovedItems/RemovedItems";
import RemainingItems from "./pages/RemainingItems/RemainingItems";

const App = () => {
  return (
    <Router>
      <Navbar />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/removed-items" element={<RemovedItems />} />
          <Route path="/remaining-items" element={<RemainingItems />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
