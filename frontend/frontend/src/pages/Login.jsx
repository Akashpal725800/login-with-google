import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSuccess = async (res) => {
    try {
      const result = await axios.post(
        "http://localhost:5000/api/auth/google",
        { token: res.credential }
      );

      localStorage.setItem("token", result.data.token);
      localStorage.setItem("user", JSON.stringify(result.data.user));

      navigate("/home");
    } catch (err) {
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>
          Login with your Google account to continue
        </p>

        <div style={styles.googleBtn}>
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => alert("Login Failed")}
          />
        </div>
      </div>
    </div>
  );
}

/* 🎨 CSS */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    width: "360px",
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
  },
  title: {
    marginBottom: "10px",
    color: "#333",
  },
  subtitle: {
    marginBottom: "30px",
    color: "#666",
    fontSize: "14px",
  },
  googleBtn: {
    display: "flex",
    justifyContent: "center",
  },
};
