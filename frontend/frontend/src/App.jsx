import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import LoginSuccess from "./pages/LoginSuccess";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={token ? <Home /> : <Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/success" element={<LoginSuccess />} />
      <Route
        path="/home"
        element={token ? <Home /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
