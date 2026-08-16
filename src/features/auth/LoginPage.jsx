import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

function validateEmail(email) {
  if (!email) return "Email tələb olunur";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Email formatı düzgün deyil";
  return "";
}

function validatePassword(password) {
  if (!password) return "Şifrə tələb olunur";
  if (password.length < 6) return "Şifrə ən az 6 simvol olmalıdır";
  return "";
}

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));

    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
    }
    if (field === "password") {
      setErrors((prev) => ({ ...prev, password: validatePassword(password) }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    if (emailError || passwordError) {
      return;
    }

    const result = login(email, password);

    if (!result.success) {
      setErrors((prev) => ({ ...prev, password: result.error }));
      return;
    }

    const redirectTo = location.state?.from || "/";
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Login</h1>
        <div className="form-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => handleBlur("email")}
          />
          {touched.email && errors.email && (
            <p className="field-error">{errors.email}</p>
          )}
        </div>

        <div className="form-field">
          <label>Şifrə</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => handleBlur("password")}
          />
          {touched.password && errors.password && (
            <p className="field-error">{errors.password}</p>
          )}
        </div>

        <button type="submit" className="btn btn--primary">Giriş et</button>
      </form>
    </div>
  );
}

export default LoginPage;