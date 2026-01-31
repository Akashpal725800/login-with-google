import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🏠 Home Page</h1>
      <h2>Welcome {user?.name}</h2>
      <p>{user?.email}</p>

      <button onClick={logout} style={{ padding: "10px 20px" }}>
        Logout
      </button>
    </div>
  );
}
