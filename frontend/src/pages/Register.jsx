import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required.";
  if (!EMAIL_RE.test(email)) errors.email = "Invalid email format.";
  if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  else if (password.length > 72) errors.password = "Password cannot exceed 72 characters.";
  return errors;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [loading, setLoading] = useState(false);

  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // clear this field's error and the banner as the user fixes things
    setErrors((prev) => {
      const { [name]: _removed, ...rest } = prev;
      return rest;
    });
    setBanner("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      const detail = err.response?.data?.detail;
      if (err.response?.status === 400 && typeof detail === "string" && detail.toLowerCase().includes("email")) {
        setBanner("Email already registered.");
        setErrors({ email: "This email is already in use." });
      } else {
        setBanner("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm rounded-lg bg-white px-10 pb-10 pt-8 shadow-md">
        <Logo />
        <h1 className="mt-4 text-center text-2xl font-medium">Create your account</h1>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
          {banner && (
            <div role="alert" className="rounded-md bg-danger px-3 py-2 text-xs text-white">
              {banner}
            </div>
          )}

          <Input name="name" placeholder="Name" maxLength={100}
            value={form.name} onChange={handleChange} error={errors.name} />

          <Input name="email" type="email" placeholder="Email"
            value={form.email} onChange={handleChange} error={errors.email} />

          <Input name="password" type="password" placeholder="Password"
            value={form.password} onChange={handleChange} error={errors.password} />

          <div className="pt-2">
            <Button type="submit" loading={loading} disabled={hasErrors}>
              Create account
            </Button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}