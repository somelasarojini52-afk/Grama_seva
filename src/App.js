
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Registration from "./pages/Registration";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Registration />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
