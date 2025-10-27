import { useState } from "react";
import { useNavigate, Link } from "react-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError({ email: "", password: "", confirmPassword: "Passwords do not match" });
      return;
    }

    const users = JSON.parse(localStorage.getItem("ticketapp_users")) || [];
    if (users.find((u) => u.email === email)) {
      setError({ email: "Email already exist", password: "", confirmPassword: "" });
      return;
    }

    users.push({ email, password });
    localStorage.setItem("ticketapp_users", JSON.stringify(users));
    localStorage.setItem("ticketapp_session", JSON.stringify({ email }));

    navigate("/dashboard");
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-linear-to-br from-orange-50 to-white">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-orange-600 mb-6">
          Create an Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="test-email-input"
              aria-describedby="email-error"
              required
            />
            {error.email && (
              <span
                id="email-error"
                data-testid="test-email-error"
                 className="text-red-600 p-2 mt-4 text-sm"
              >
                ${error.email}
              </span>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="test-password-input"
              aria-describedby="password-error"
              required
            />
            {error.password && (
              <span
                id="password-error"
                data-testid="test-password-error"
                 className="text-red-600 p-2 mt-4 text-sm"
              >${error.password}</span>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              data-testid="test-confirmpassword-input"
              aria-describedby="confirmpassword-error"
              required
            />
            {error.confirmPassword && (
              <span
                id="confirmpassword-error"
                data-testid="test-confirmpassword-error"
                 className="text-red-600 p-2 mt-4 text-sm"
              >${error.confirmPassword}</span>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
          >
            Sign Up
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-orange-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
