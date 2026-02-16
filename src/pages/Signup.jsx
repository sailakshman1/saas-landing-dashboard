import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { addRegisteredUser, getRegisteredUsers, setAuth } from "../utils/auth";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fullName, email, password) {
  const nextErrors = {
    fullName: "",
    email: "",
    password: "",
  };

  if (!fullName.trim()) {
    nextErrors.fullName = "Full name is required.";
  }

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

export default function Signup() {
  const navigate = useNavigate();
  const timeoutRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
  });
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

    const nextErrors = validate(fullName, email, password);
    setErrors(nextErrors);

    if (nextErrors.fullName || nextErrors.email || nextErrors.password) {
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const emailAlreadyRegistered = getRegisteredUsers().some(
      (user) => user.email === normalizedEmail,
    );

    if (emailAlreadyRegistered) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        email: "An account with this email already exists.",
      }));
      return;
    }

    setLoading(true);

    timeoutRef.current = window.setTimeout(() => {
      const normalizedName = fullName.trim();
      const normalizedPassword = password.trim();

      addRegisteredUser({
        name: normalizedName,
        email: normalizedEmail,
        password: normalizedPassword,
      });

      setAuth({
        token: "fake-token",
        fullName: normalizedName,
        email: normalizedEmail,
      });

      setLoading(false);
      navigate("/dashboard", { replace: true });
    }, 1000);
  };

  return (
    <AuthShell
      title="Create your account"
      description="Start using your dashboard in under a minute."
      footerText="Already have an account?"
      footerLinkLabel="Log in"
      footerLinkTo="/login"
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="signup-full-name"
            className="mb-2 block text-sm text-[#9E9E9E]"
          >
            Full Name
          </label>
          <Input
            id="signup-full-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "signup-full-name-error" : undefined
            }
            disabled={loading}
          />
          {errors.fullName ? (
            <p
              id="signup-full-name-error"
              className="mt-2 text-sm text-[#FF9898]"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="mb-2 block text-sm text-[#9E9E9E]"
          >
            Email
          </label>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "signup-email-error" : undefined}
            disabled={loading}
          />
          {errors.email ? (
            <p id="signup-email-error" className="mt-2 text-sm text-[#FF9898]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="mb-2 block text-sm text-[#9E9E9E]"
          >
            Password
          </label>
          <Input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "signup-password-error" : undefined
            }
            disabled={loading}
          />
          {errors.password ? (
            <p
              id="signup-password-error"
              className="mt-2 text-sm text-[#FF9898]"
            >
              {errors.password}
            </p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign up"}
        </Button>
      </form>
    </AuthShell>
  );
}
