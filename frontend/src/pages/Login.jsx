import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = location.state?.registered;

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate("/", { replace: true });
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid email or password");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const invalid = Boolean(error);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-lg bg-white px-10 pb-10 pt-8 shadow-md">
        <Logo />
        <h1 className="mt-4 text-center text-3xl font-semibold">Welcome back</h1>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
          {justRegistered && !error && (
            <div role="status" className="rounded-md bg-green-100 px-3 py-2 text-center text-sm text-green-800">
              Account created. Log in to continue.
            </div>
          )}
          {error && (
            <div role="alert" className="rounded-md bg-danger px-3 py-2 text-center text-sm text-white">
              {error}
            </div>
          )}

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            invalid={invalid}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            invalid={invalid}
          />

          <div className="pt-2">
            <Button type="submit" variant="primary" loading={loading}>
              Log in
            </Button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}