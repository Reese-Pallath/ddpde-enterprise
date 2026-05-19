import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const login = () => {
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at center,#0f172a,#020617)",
      }}
    >
      <div
        className="card"
        style={{
          width: 420,
          padding: 40,
        }}
      >
        <h1
          style={{
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          DDPDE
        </h1>

        <input
          placeholder="Email"
          style={{
            width: "100%",
            padding: 14,
            marginBottom: 16,
            borderRadius: 10,
            border: "none",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: 14,
            marginBottom: 20,
            borderRadius: 10,
            border: "none",
          }}
        />

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 10,
            border: "none",
            background: "#3b82f6",
            color: "white",
            fontWeight: 600,
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}