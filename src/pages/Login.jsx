import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { getRegisteredUsers, setAuth } from "../utils/auth";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(email, password) {
  const nextErrors = {
    email: "",
    password: "",
  };

  if (!email.trim()) {
    nextErrors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    nextErrors.email = "Enter a valid email address.";
  }

  if (!password.trim()) {
    nextErrors.password = "Password is required.";
  }

  return nextErrors;
}

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const timeoutRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate(email, password);
    setErrors(nextErrors);
    setFormError("");

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setLoading(true);

    timeoutRef.current = window.setTimeout(() => {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedPassword = password.trim();
      const registeredUsers = getRegisteredUsers();

      if (registeredUsers.length === 0) {
        setLoading(false);
        setFormError("No account found. Please create an account first.");
        return;
      }

      const matchedUser = registeredUsers.find(
        (user) =>
          user.email === normalizedEmail &&
          user.password === normalizedPassword,
      );

      if (!matchedUser) {
        setLoading(false);
        setFormError("Invalid email or password.");
        return;
      }

      setAuth({
        token: "fake-token",
        fullName: matchedUser.name,
        email: matchedUser.email,
      });

      setLoading(false);

      const redirectTo = location.state?.from || "/dashboard";
      navigate(redirectTo, { replace: true });
    }, 1000);
  };

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue to your dashboard."
      footerText="New here?"
      footerLinkLabel="Create an account"
      footerLinkTo="/signup"
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm text-[#9E9E9E]"
          >
            Email
          </label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            disabled={loading}
          />
          {errors.email ? (
            <p id="login-email-error" className="mt-2 text-sm text-[#FF9898]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-2 block text-sm text-[#9E9E9E]"
          >
            Password
          </label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            disabled={loading}
          />
          {errors.password ? (
            <p
              id="login-password-error"
              className="mt-2 text-sm text-[#FF9898]"
            >
              {errors.password}
            </p>
          ) : null}
        </div>

        {formError ? (
          <p
            role="alert"
            className="rounded-[5px] border border-[#3A1E24] bg-[#24161A] px-4 py-3 text-sm text-[#FF9898]"
          >
            {formError}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </AuthShell>
  );
}
