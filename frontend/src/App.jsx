import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Components from "./pages/Components";
import BuildLaptop from "./pages/BuildLaptop";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/components"
          element={<Components />}
        />

        <Route
          path="/build"
          element={<BuildLaptop />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;